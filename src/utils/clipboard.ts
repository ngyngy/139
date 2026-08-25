/**
 * Robust copy to clipboard utility with fallback for iframe environments
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  if (!text) return false;
  
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      console.warn('Navigator clipboard failed, falling back to execCommand', err);
    }
  }

  // Fallback using textarea element
  try {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);
    return successful;
  } catch (err) {
    console.error('Copy fallback failed', err);
    return false;
  }
}

export function formatShareText(title: string, url: string, code?: string): string {
  if (code) {
    return `${title}\n链接: ${url}  提取码:${code}  复制内容打开中国移动云盘手机APP，操作更方便哦\n本资源由 https://139.wangpan8.com 提供`;
  }
  return `${title}\n链接: ${url}\n复制内容打开中国移动云盘手机APP，操作更方便哦\n本资源由 https://139.wangpan8.com 提供`;
}
