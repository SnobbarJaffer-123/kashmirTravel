import { useEffect } from 'react';

export function useTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | Kashmir Travel` : 'Kashmir Travel';
  }, [title]);
}