import React, { useState } from 'react';
import styled from 'styled-components';

interface InviteLinkProps {
  roomId: string;
}

const InviteContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: ${({ theme }) => theme.colors.cellBackground};
  border: 2px solid ${({ theme }) => theme.colors.cellBorder};
  width: 100%;
  max-width: 500px;
`;

const InviteTitle = styled.h3`
  font-size: ${({ theme }) => theme.fonts.sizes.small};
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
  text-align: center;
`;

const LinkContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  width: 100%;
  align-items: stretch;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: column;
  }
`;

const LinkInput = styled.input`
  flex: 1;
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  border: 2px solid ${({ theme }) => theme.colors.primary};
  padding: 0.8rem;
  font-size: ${({ theme }) => theme.fonts.sizes.small};
  font-family: inherit;
  text-align: center;
  min-width: 0;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.accent};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    text-align: left;
  }
`;

const CopyButton = styled.button<{ $copied: boolean }>`
  background: ${({ theme, $copied }) => 
    $copied ? theme.colors.accent : theme.colors.buttonBackground};
  color: ${({ theme }) => theme.colors.buttonText};
  border: 2px solid ${({ theme }) => theme.colors.accent};
  padding: 0.8rem 1.2rem;
  font-size: ${({ theme }) => theme.fonts.sizes.small};
  font-family: inherit;
  white-space: nowrap;
  transition: all 0.3s ease;
  min-width: 120px;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.buttonHover};
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const WaitingMessage = styled.p`
  font-size: ${({ theme }) => theme.fonts.sizes.small};
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
  margin: 0;
  opacity: 0.8;
  animation: pulse 2s infinite;
`;

export default function InviteLink({ roomId }: InviteLinkProps) {
  const [copied, setCopied] = useState(false);
  
  const inviteUrl = `${window.location.origin}${window.location.pathname}?room=${roomId}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      // Fallback для старых браузеров
      const textArea = document.createElement('textarea');
      textArea.value = inviteUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <InviteContainer>
      <InviteTitle>Пригласи друга к игре</InviteTitle>
      
      <LinkContainer>
        <LinkInput
          type="text"
          value={inviteUrl}
          readOnly
          onClick={(e) => (e.target as HTMLInputElement).select()}
        />
        <CopyButton 
          onClick={handleCopy}
          $copied={copied}
          disabled={copied}
        >
          {copied ? 'Скопировано!' : 'Копировать'}
        </CopyButton>
      </LinkContainer>
      
      <WaitingMessage>
        Ожидание второго игрока...
      </WaitingMessage>
    </InviteContainer>
  );
}
