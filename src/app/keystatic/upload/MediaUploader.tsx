'use client';

import { useEffect, useMemo, useState } from 'react';
import { Avatar } from '@keystar/ui/avatar';
import { ActionButton, Button } from '@keystar/ui/button';
import { Checkbox } from '@keystar/ui/checkbox';
import { ClientSideOnlyDocumentElement, KeystarProvider } from '@keystar/ui/core';
import { DropZone, FileTrigger } from '@keystar/ui/drag-and-drop';
import { Icon } from '@keystar/ui/icon';
import { arrowLeftIcon } from '@keystar/ui/icon/icons/arrowLeftIcon';
import { checkCircleIcon } from '@keystar/ui/icon/icons/checkCircleIcon';
import { copyIcon } from '@keystar/ui/icon/icons/copyIcon';
import { fileImageIcon } from '@keystar/ui/icon/icons/fileImageIcon';
import { fileVideoIcon } from '@keystar/ui/icon/icons/fileVideoIcon';
import { uploadCloudIcon } from '@keystar/ui/icon/icons/uploadCloudIcon';
import { xIcon } from '@keystar/ui/icon/icons/xIcon';
import { Box, Divider, Flex, HStack, VStack } from '@keystar/ui/layout';
import { TextLink } from '@keystar/ui/link';
import { Notice } from '@keystar/ui/notice';
import { Item, Picker } from '@keystar/ui/picker';
import { ProgressBar, ProgressCircle } from '@keystar/ui/progress';
import { TextField } from '@keystar/ui/text-field';
import { Toaster, toastQueue } from '@keystar/ui/toast';
import { Heading, Text } from '@keystar/ui/typography';

type Editor = { login: string; avatarUrl?: string };
type Session = { editor: Editor | null; folders: string[] };
type Uploaded = { name: string; url: string; isVideo: boolean };

const ACCEPTED_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'image/gif',
  'video/mp4',
  'video/webm',
  'video/quicktime',
];

// Mirrors the server's naming so the path preview matches what gets uploaded.
function slugSegment(value: string) {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s.-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[-.]+|[-.]+$/g, '');
}

function cleanFileName(name: string) {
  const dot = name.lastIndexOf('.');
  if (dot <= 0) return slugSegment(name);
  return `${slugSegment(name.slice(0, dot))}.${name.slice(dot + 1).toLowerCase()}`;
}

function formatBytes(bytes: number) {
  if (bytes >= 1024 ** 3) return `${(bytes / 1024 ** 3).toFixed(2)} GB`;
  if (bytes >= 1024 ** 2) return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function contentTypeFor(file: File) {
  if (file.type) return file.type;
  const ext = file.name.split('.').pop()?.toLowerCase();
  return ext === 'mov' ? 'video/quicktime' : ext === 'mp4' ? 'video/mp4' : '';
}

function isVideo(file: File) {
  return contentTypeFor(file).startsWith('video/');
}

function putWithProgress(
  url: string,
  headers: Record<string, string>,
  file: File,
  onProgress: (fraction: number) => void
) {
  return new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('PUT', url);
    for (const [name, value] of Object.entries(headers)) xhr.setRequestHeader(name, value);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(e.loaded / e.total);
    xhr.onload = () =>
      xhr.status >= 200 && xhr.status < 300
        ? resolve()
        : reject(new Error(`the upload failed (${xhr.status})`));
    xhr.onerror = () => reject(new Error('the upload failed: network error'));
    xhr.send(file);
  });
}

export default function MediaUploader() {
  return (
    <KeystarProvider colorScheme="auto">
      <ClientSideOnlyDocumentElement bodyBackground="surface" />
      {/* Same typeface as the Keystatic admin */}
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <Box backgroundColor="surface" minHeight="100vh">
        <UploaderContent />
      </Box>
      <Toaster />
    </KeystarProvider>
  );
}

function Header({ editor }: { editor: Editor | null }) {
  return (
    <Box borderBottom="neutral" paddingX="xlarge" paddingY="regular">
      <Flex alignItems="center" justifyContent="space-between" height="element.regular">
        <HStack gap="regular" alignItems="center">
          <Icon src={arrowLeftIcon} color="neutralSecondary" />
          <TextLink href="/keystatic">
            Back to Keystatic
          </TextLink>
        </HStack>
        {editor && (
          <HStack gap="regular" alignItems="center">
            <Text color="neutralSecondary" size="small">
              {editor.login}
            </Text>
            {editor.avatarUrl ? (
              <Avatar src={editor.avatarUrl} alt="" size="small" />
            ) : (
              <Avatar name={editor.login} size="small" />
            )}
          </HStack>
        )}
      </Flex>
    </Box>
  );
}

function UploaderContent() {
  const [session, setSession] = useState<Session | null>(null);
  const [folder, setFolder] = useState('uploads');
  const [subfolder, setSubfolder] = useState('');
  const [replace, setReplace] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [current, setCurrent] = useState<{ label: string; progress: number } | null>(null);
  const [error, setError] = useState('');
  const [uploaded, setUploaded] = useState<Uploaded[]>([]);

  useEffect(() => {
    fetch('/api/media/upload-url', { cache: 'no-store' })
      .then((r) => r.json())
      .then(setSession)
      .catch(() => setSession({ editor: null, folders: [] }));
  }, []);

  const pathPrefix = useMemo(() => {
    const sub = subfolder.split('/').map(slugSegment).filter(Boolean).join('/');
    return [folder, sub].filter(Boolean).join('/');
  }, [folder, subfolder]);

  function addFiles(list: File[]) {
    const accepted = list.filter((f) => ACCEPTED_TYPES.includes(contentTypeFor(f)));
    if (accepted.length < list.length) {
      setError('Some files were skipped: only JPG, PNG, WebP, AVIF, GIF, MP4, WebM and MOV files can be uploaded.');
    } else {
      setError('');
    }
    setFiles((prev) => {
      const seen = new Set(prev.map((f) => `${f.name}:${f.size}`));
      return [...prev, ...accepted.filter((f) => !seen.has(`${f.name}:${f.size}`))];
    });
  }

  async function upload() {
    setBusy(true);
    setError('');
    const remaining = [...files];
    try {
      while (remaining.length) {
        const file = remaining[0];
        const label = file.name;
        setCurrent({ label, progress: 0 });
        const res = await fetch('/api/media/upload-url', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            folder,
            subfolder,
            filename: file.name,
            contentType: contentTypeFor(file),
            size: file.size,
            replace,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(
            data.exists
              ? `${file.name}: a file already exists at ${data.url}. Rename the file, or tick "Replace existing files".`
              : `${file.name}: ${data.message ?? 'could not start the upload.'}`
          );
        }
        await putWithProgress(data.upload.url, data.upload.headers, file, (progress) =>
          setCurrent({ label, progress })
        );
        setUploaded((u) => [{ name: file.name, url: data.url, isVideo: isVideo(file) }, ...u]);
        remaining.shift();
        setFiles([...remaining]);
      }
      toastQueue.positive('Upload complete', { timeout: 5000 });
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setCurrent(null);
      setBusy(false);
    }
  }

  async function copy(url: string) {
    await navigator.clipboard.writeText(url);
    toastQueue.positive('Link copied', { timeout: 5000 });
  }

  if (!session) {
    return (
      <Flex height="100vh" alignItems="center" justifyContent="center">
        <ProgressCircle aria-label="Loading" isIndeterminate />
      </Flex>
    );
  }

  if (!session.editor) {
    return (
      <>
        <Header editor={null} />
        <Box maxWidth="container.small" marginX="auto" paddingX="xlarge" paddingY="xxlarge">
          <VStack gap="xlarge">
            <Heading size="large">Upload media</Heading>
            <Notice tone="neutral">
              <Text>
                Sign in to <TextLink href="/keystatic">Keystatic</TextLink> with a GitHub account
                that can edit the site, then come back to this page.
              </Text>
            </Notice>
          </VStack>
        </Box>
      </>
    );
  }

  const totalBytes = files.reduce((n, f) => n + f.size, 0);

  return (
    <>
      <Header editor={session.editor} />
      <Box maxWidth="container.small" marginX="auto" paddingX="xlarge" paddingY="xxlarge">
        <VStack gap="xxlarge">
          <VStack gap="regular">
            <Heading size="large">Upload media</Heading>
            <Text color="neutralSecondary">
              Files go straight to the media CDN. Copy a link and paste it into a Keystatic URL
              field: Header Image URL, Asset URL or Video Embed URL.
            </Text>
          </VStack>

          <VStack gap="xlarge">
            <Flex gap="large" wrap>
              <Picker
                label="Folder"
                selectedKey={folder}
                onSelectionChange={(key) => setFolder(String(key))}
                isDisabled={busy}
                flex="1"
                minWidth="alias.singleLineWidth"
              >
                {session.folders.map((f) => (
                  <Item key={f}>{f}</Item>
                ))}
              </Picker>
              <TextField
                label="Subfolder"
                description="Optional, e.g. the project name"
                value={subfolder}
                onChange={setSubfolder}
                isDisabled={busy}
                flex="1"
                minWidth="alias.singleLineWidth"
              />
            </Flex>

            <DropZone
              onDrop={async (e) => {
                if (busy) return;
                const items = e.items.filter((i) => i.kind === 'file');
                addFiles(await Promise.all(items.map((i) => i.getFile())));
              }}
            >
              {({ isDropTarget }) => (
                <VStack padding="xxlarge" gap="large" alignItems="center">
                  <Icon
                    size="large"
                    src={uploadCloudIcon}
                    color={isDropTarget ? 'accent' : 'neutralSecondary'}
                  />
                  <VStack gap="regular" alignItems="center">
                    <Text slot="label" weight="medium">
                      {isDropTarget ? 'Drop to add' : 'Drag and drop images or videos'}
                    </Text>
                    <Text size="small" color="neutralTertiary">
                      JPG, PNG, WebP, AVIF, GIF, MP4, WebM or MOV, up to 5 GB each
                    </Text>
                  </VStack>
                  <FileTrigger
                    allowsMultiple
                    acceptedFileTypes={ACCEPTED_TYPES}
                    onSelect={(list) => addFiles(Array.from(list ?? []))}
                  >
                    <Button isDisabled={busy}>Choose files</Button>
                  </FileTrigger>
                </VStack>
              )}
            </DropZone>

            {files.length > 0 && (
              <Box border="neutral" borderRadius="medium">
                {files.map((file, i) => (
                  <Box key={`${file.name}:${file.size}`}>
                    {i > 0 && <Divider />}
                    <HStack gap="regular" alignItems="center" paddingX="large" paddingY="regular">
                      <Icon
                        src={isVideo(file) ? fileVideoIcon : fileImageIcon}
                        color="neutralSecondary"
                      />
                      <VStack gap="medium" flex minWidth={0}>
                        <Text weight="medium" truncate>
                          {file.name}
                        </Text>
                        <Text size="small" color="neutralTertiary" truncate>
                          {formatBytes(file.size)} &middot; media.cinedise.com/{pathPrefix}/
                          {cleanFileName(file.name)}
                        </Text>
                      </VStack>
                      {current && i === 0 ? (
                        <ProgressBar
                          aria-label={`Uploading ${file.name}`}
                          value={Math.round(current.progress * 100)}
                          width="scale.1600"
                        />
                      ) : (
                        <ActionButton
                          prominence="low"
                          aria-label={`Remove ${file.name}`}
                          isDisabled={busy}
                          onPress={() => setFiles((fs) => fs.filter((f) => f !== file))}
                        >
                          <Icon src={xIcon} />
                        </ActionButton>
                      )}
                    </HStack>
                  </Box>
                ))}
              </Box>
            )}

            <Checkbox isSelected={replace} onChange={setReplace} isDisabled={busy}>
              <Text>Replace existing files with the same name</Text>
              <Text slot="description">The old version can keep showing for up to a day.</Text>
            </Checkbox>

            {error && (
              <Notice tone="critical">
                <Text>{error}</Text>
              </Notice>
            )}

            <HStack gap="large" alignItems="center">
              <Button
                prominence="high"
                onPress={upload}
                isDisabled={busy || files.length === 0}
              >
                {busy
                  ? 'Uploading…'
                  : files.length > 1
                    ? `Upload ${files.length} files`
                    : 'Upload'}
              </Button>
              {files.length > 0 && !busy && (
                <Text size="small" color="neutralTertiary">
                  {files.length} file{files.length === 1 ? '' : 's'}, {formatBytes(totalBytes)}
                </Text>
              )}
            </HStack>
          </VStack>

          {uploaded.length > 0 && (
            <VStack gap="large">
              <Heading size="small">Uploaded</Heading>
              <Box border="neutral" borderRadius="medium">
                {uploaded.map((item, i) => (
                  <Box key={item.url}>
                    {i > 0 && <Divider />}
                    <HStack gap="regular" alignItems="center" paddingX="large" paddingY="regular">
                      <Icon src={checkCircleIcon} color="positive" />
                      <VStack gap="medium" flex minWidth={0}>
                        <Text weight="medium" truncate>
                          {item.name}
                        </Text>
                        <TextLink href={item.url} target="_blank" rel="noreferrer">
                          <Text size="small" truncate>
                            {item.url}
                          </Text>
                        </TextLink>
                      </VStack>
                      <ActionButton onPress={() => copy(item.url)}>
                        <Icon src={copyIcon} />
                        <Text>Copy link</Text>
                      </ActionButton>
                    </HStack>
                  </Box>
                ))}
              </Box>
            </VStack>
          )}
        </VStack>
      </Box>
    </>
  );
}
