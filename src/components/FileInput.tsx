import React, { useRef } from "react";
import { styled } from "@/styles";
import ErrorText from "./ErrorText";
import { animations } from "@/styles/animations";
import { translate } from "@/i18n/translate";
import { useLocale } from "./Contexts/LocaleContext";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";

interface FileInputProps {
  marginOff?: boolean;
  label?: string;
  transparent?: boolean;
  placeholder?: string;
  showLabel?: boolean;
  disabled?: boolean;
  linkedLabelText?: string;
  onLinkedLabelClick?: () => void;
  value: string | undefined;
  onChange: (file: File | undefined) => void;
  error?: string;
  noMessageError?: boolean;
  disableCopyPaste?: boolean;
}

const FileInput: React.FC<FileInputProps> = ({
  marginOff,
  label,
  placeholder = "Upload de arquivo",
  showLabel = true,
  disabled = false,
  linkedLabelText,
  onLinkedLabelClick,
  value,
  onChange,
  error,
  noMessageError = false,
}) => {
  const { locale } = useLocale();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || undefined;
    onChange(file);
  };

  const handleClick = () => {
    if (!disabled) {
      fileInputRef.current?.click();
    }
  };

  return (
    <>
      <FileInputWrapper disabled={disabled} marginOff={marginOff}>
        <FileInputRow>
          {showLabel && label && <FileInputLabel>{label}</FileInputLabel>}
          {linkedLabelText && onLinkedLabelClick && (
            <LinkedLabel onClick={onLinkedLabelClick}>{linkedLabelText}</LinkedLabel>
          )}
        </FileInputRow>
        <FileDisplay onClick={handleClick} disabled={disabled} error={!!error}>
          <span>{value || placeholder}</span>
          <UploadButton type="button" disabled={disabled}>
            {translate(locale, TranslationKeysEnum.SELECT)}
          </UploadButton>
        </FileDisplay>
        <HiddenFileInput
          ref={fileInputRef}
          type="file"
          accept=".pfx"
          onChange={handleFileChange}
        />
        {error && !noMessageError && <ErrorText text={error} />}
      </FileInputWrapper>
    </>
  );
};

const FileInputWrapper = styled("div", {
  display: "flex",
  flexDirection: "column",
  marginTop: "$xxl",
  width: "100%",
  variants: {
    marginOff: {
      true: {
        margin: "unset",
      },
    },
    disabled: {
      true: {
        opacity: 0.6,
      },
    },
  },
});

const FileInputLabel = styled("label", {
  color: "$textPrimary",
  opacity: "80%",
  letterSpacing: "-0.06px",
  fontWeight: 600,
  fontSize: "$lg",
  fontFamily: "$primary",

  '@media (max-width: 768px)': {
    fontSize: '$md',
  },
});

const FileInputRow = styled("div", {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: "$xs",
  position: "relative",
});

const FileDisplay = styled("div", {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  borderRadius: "$md",
  backgroundColor: "$subtleBackground",
  color: "$textSecondary",
  padding: "$md $lg",
  fontWeight: 600,
  fontSize: "$md",
  fontFamily: "$primary",
  border: "1px solid $borderColor",
  cursor: "pointer",
  transition: "0.3s",
  variants: {
    disabled: {
      true: {
        cursor: "not-allowed",
        opacity: 0.6,
      },
    },
    error: {
      true: {
        borderColor: "$error",
      },
    },
  },

  '@media (max-width: 768px)': {
    fontSize: '$sm',
  },
});

const UploadButton = styled("button", {
  backgroundColor: "$primaryColor",
  color: "$background",
  padding: "$xs $md",
  borderRadius: "$md",
  border: "none",
  cursor: "pointer",
  fontWeight: 600,
  "&:hover": {
    opacity: 0.8,
  },
  "&:not(:hover)": {
    opacity: 1,
  },
  "&:disabled": {
    backgroundColor: "$mutedText",
    cursor: "not-allowed",
  },
});

const HiddenFileInput = styled("input", {
  display: "none",
});

const LinkedLabel = styled("a", {
  color: "$linkColor",
  fontWeight: 600,
  cursor: "pointer",
  textDecoration: "none",
  "&:hover": {
    textDecoration: "underline",
  },
});

export default FileInput;
