import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FileDropZone, validateFileType, validateFileSize } from './FileDropZone';

function makeFile(name: string, type: string, size = 100): File {
  const file = new File(['x'.repeat(size)], name, { type });
  return file;
}

function renderZone(props: Partial<Parameters<typeof FileDropZone>[0]> = {}) {
  const onFilesSelected = vi.fn();
  const utils = render(
    <FileDropZone onFilesSelected={onFilesSelected} {...props} />
  );
  return { ...utils, onFilesSelected };
}

describe('FileDropZone', () => {
  describe('rendering', () => {
    it('renders the drop zone button', () => {
      renderZone();
      expect(screen.getByRole('button', { name: /drop files here/i })).toBeInTheDocument();
    });

    it('renders accept hint when accept prop is set', () => {
      renderZone({ accept: 'image/*' });
      expect(screen.getByText(/Accepted: image\/\*/i)).toBeInTheDocument();
    });

    it('renders max size hint when maxSize > 0', () => {
      renderZone({ maxSize: 5 * 1024 * 1024 });
      expect(screen.getByText(/Max size: 5\.0 MB/i)).toBeInTheDocument();
    });

    it('renders as disabled', () => {
      renderZone({ disabled: true });
      const btn = screen.getByRole('button', { name: /drop files here/i });
      expect(btn).toHaveAttribute('aria-disabled', 'true');
    });
  });

  describe('drag and drop', () => {
    it('highlights on dragover', () => {
      renderZone();
      const zone = screen.getByRole('button');
      fireEvent.dragOver(zone);
      expect(zone).toHaveClass('border-primary-500');
    });

    it('removes highlight on dragleave', () => {
      renderZone();
      const zone = screen.getByRole('button');
      fireEvent.dragOver(zone);
      fireEvent.dragLeave(zone);
      expect(zone).not.toHaveClass('border-primary-500');
    });

    it('calls onFilesSelected on valid drop', () => {
      const { onFilesSelected } = renderZone();
      const file = makeFile('photo.jpg', 'image/jpeg');
      const zone = screen.getByRole('button');
      fireEvent.drop(zone, {
        dataTransfer: { files: [file] },
      });
      expect(onFilesSelected).toHaveBeenCalledWith([file]);
    });

    it('does not call onFilesSelected on drop when disabled', () => {
      const { onFilesSelected } = renderZone({ disabled: true });
      const file = makeFile('photo.jpg', 'image/jpeg');
      fireEvent.drop(screen.getByRole('button'), {
        dataTransfer: { files: [file] },
      });
      expect(onFilesSelected).not.toHaveBeenCalled();
    });
  });

  describe('file validation', () => {
    it('shows type error for rejected file type', () => {
      renderZone({ accept: 'image/*' });
      const file = makeFile('doc.pdf', 'application/pdf');
      fireEvent.drop(screen.getByRole('button'), {
        dataTransfer: { files: [file] },
      });
      expect(screen.getByRole('alert')).toBeInTheDocument();
      expect(screen.getByText(/unsupported file type/i)).toBeInTheDocument();
    });

    it('shows size error for oversized file', () => {
      renderZone({ maxSize: 50 });
      const file = makeFile('big.jpg', 'image/jpeg', 200);
      fireEvent.drop(screen.getByRole('button'), {
        dataTransfer: { files: [file] },
      });
      expect(screen.getByRole('alert')).toBeInTheDocument();
      expect(screen.getByText(/exceeds the maximum size/i)).toBeInTheDocument();
    });

    it('does not call onFilesSelected for all-invalid files', () => {
      const { onFilesSelected } = renderZone({ accept: 'image/*' });
      const file = makeFile('doc.pdf', 'application/pdf');
      fireEvent.drop(screen.getByRole('button'), {
        dataTransfer: { files: [file] },
      });
      expect(onFilesSelected).not.toHaveBeenCalled();
    });
  });

  describe('accepted files list', () => {
    it('renders accepted file name after valid drop', () => {
      renderZone();
      const file = makeFile('photo.jpg', 'image/jpeg');
      fireEvent.drop(screen.getByRole('button'), {
        dataTransfer: { files: [file] },
      });
      expect(screen.getByText('photo.jpg')).toBeInTheDocument();
    });

    it('renders remove button for accepted file', () => {
      renderZone();
      const file = makeFile('photo.jpg', 'image/jpeg');
      fireEvent.drop(screen.getByRole('button'), {
        dataTransfer: { files: [file] },
      });
      expect(screen.getByRole('button', { name: 'Remove photo.jpg' })).toBeInTheDocument();
    });

    it('removes file from list when remove button clicked', () => {
      renderZone();
      const file = makeFile('photo.jpg', 'image/jpeg');
      fireEvent.drop(screen.getByRole('button'), {
        dataTransfer: { files: [file] },
      });
      fireEvent.click(screen.getByRole('button', { name: 'Remove photo.jpg' }));
      expect(screen.queryByText('photo.jpg')).toBeNull();
    });
  });

  describe('keyboard activation', () => {
    it('opens file picker on Enter key', () => {
      renderZone();
      const zone = screen.getByRole('button');
      const inputEl = document.querySelector('input[type="file"]') as HTMLInputElement;
      const clickSpy = vi.spyOn(inputEl, 'click');
      fireEvent.keyDown(zone, { key: 'Enter' });
      expect(clickSpy).toHaveBeenCalled();
    });

    it('opens file picker on Space key', () => {
      renderZone();
      const zone = screen.getByRole('button');
      const inputEl = document.querySelector('input[type="file"]') as HTMLInputElement;
      const clickSpy = vi.spyOn(inputEl, 'click');
      fireEvent.keyDown(zone, { key: ' ' });
      expect(clickSpy).toHaveBeenCalled();
    });
  });
});

// ── Utility function tests ──────────────────────────────────────────────────

describe('validateFileType', () => {
  it('returns true when accept is empty', () => {
    expect(validateFileType(makeFile('file.xyz', 'unknown/x'), '')).toBe(true);
  });

  it('matches MIME wildcard "image/*"', () => {
    expect(validateFileType(makeFile('photo.jpg', 'image/jpeg'), 'image/*')).toBe(true);
    expect(validateFileType(makeFile('doc.pdf', 'application/pdf'), 'image/*')).toBe(false);
  });

  it('matches exact MIME type', () => {
    expect(validateFileType(makeFile('doc.pdf', 'application/pdf'), 'application/pdf')).toBe(true);
    expect(validateFileType(makeFile('doc.pdf', 'application/pdf'), 'text/plain')).toBe(false);
  });

  it('matches extension ".pdf"', () => {
    expect(validateFileType(makeFile('doc.pdf', 'application/pdf'), '.pdf')).toBe(true);
    expect(validateFileType(makeFile('doc.txt', 'text/plain'), '.pdf')).toBe(false);
  });

  it('matches comma-separated patterns', () => {
    const accept = 'image/*,.pdf';
    expect(validateFileType(makeFile('img.png', 'image/png'), accept)).toBe(true);
    expect(validateFileType(makeFile('doc.pdf', 'application/pdf'), accept)).toBe(true);
    expect(validateFileType(makeFile('data.csv', 'text/csv'), accept)).toBe(false);
  });
});

describe('validateFileSize', () => {
  it('returns true when size equals maxSize', () => {
    expect(validateFileSize(makeFile('f', 'text/plain', 100), 100)).toBe(true);
  });

  it('returns true when size is below maxSize', () => {
    expect(validateFileSize(makeFile('f', 'text/plain', 50), 100)).toBe(true);
  });

  it('returns false when size exceeds maxSize', () => {
    expect(validateFileSize(makeFile('f', 'text/plain', 101), 100)).toBe(false);
  });
});
