import styled from 'styled-components';

export const CompactBodyText = styled.span<{ $fontSize: number; $wrap: boolean }>`
  font-size: ${(props) => props.$fontSize}px;
  line-height: 1.1;
  white-space: ${(props) => (props.$wrap ? 'normal' : 'nowrap')};
  overflow-wrap: anywhere;
  overflow: hidden;
  text-overflow: ellipsis;

  .custom-emoji {
    height: 1em;
    width: auto;
    vertical-align: middle;
    margin: 0 1px;
  }
`;
