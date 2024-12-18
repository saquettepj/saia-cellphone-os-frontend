import React, { useEffect, useState } from "react";
import { styled } from "@/styles";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";
import { translate } from "@/i18n/translate";
import { useLocale } from "../Contexts/LocaleContext";
import { ICompany } from "@/interfaces/ICompany";
import GridContentWrapper from "../GridContentWrapper";
import { ICheckList } from "@/interfaces/ICheckList";
import CheckboxWithLabel from "../CheckboxWithLabel";
import { transformListStringsOnObject } from "@/utils/transformListStringsOnObject";
import OverFlowTextView from "../OverFlowTextView";

interface CheckListDescriptionProps {
  companyData: ICompany | undefined;
  onChecklistUpdate: (responses: Record<string, boolean>) => void;
}

const CheckListDescription: React.FC<CheckListDescriptionProps> = ({
  companyData,
  onChecklistUpdate,
}) => {
  const { locale } = useLocale();

  const [checklists, setChecklists] = useState<ICheckList[]>([]);
  const [selectedChecklistIndexes, setSelectedChecklistIndexes] = useState<number[]>([]);
  const [responses, setResponses] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (companyData?.lists) {
      const lists = transformListStringsOnObject(companyData.lists);
      setChecklists(lists);
      setSelectedChecklistIndexes(
        lists.map((list, index) => (list.pin ? index : null)).filter((index) => index !== null) as number[]
      );
    }
  }, [companyData]);

  const handleCheckboxChange = (input: string, checked: boolean) => {
    setResponses((prev) => {
      const updated = { ...prev, [input]: checked };
      onChecklistUpdate(updated);
      return updated;
    });
  };

  const toggleChecklistSelection = (index: number) => {
    setSelectedChecklistIndexes((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  return (
    <ListWrapper>
      <TitleContainer>
        <ListTitle>{translate(locale, TranslationKeysEnum.CHECKLISTS)}</ListTitle>
      </TitleContainer>

      <ContentWrapper>
        <ChecklistSelector>
          {checklists.map((checklist, index) => (
            <ChecklistButton
              key={index}
              isSelected={selectedChecklistIndexes.includes(index)}
              onClick={() => toggleChecklistSelection(index)}
            >
              {checklist.name}
            </ChecklistButton>
          ))}
        </ChecklistSelector>

        <GridContentWrapper columnQuantity={2}>
          {checklists
            .filter((_, index) => selectedChecklistIndexes.includes(index))
            .map((item, index) => (
              <CheckListContent key={index}>
                <CheckListTitle>{<OverFlowTextView value={item.name} maxLength={35} size="xl" fontSize="xl"/>}</CheckListTitle>
                <CheckList>
                  <GridContentWrapper columnQuantity={2}>
                    {item.input.map((input, inputIndex) => (
                      <SmallBox>
                        <CheckboxWithLabel
                          key={inputIndex}
                          label={input}
                          clickableLabel={false}
                          checked={responses[input] || false}
                          onChange={(checked) => handleCheckboxChange(input, checked)}
                        />
                      </SmallBox>
                    ))}
                  </GridContentWrapper>
                </CheckList>
              </CheckListContent>
            ))}
        </GridContentWrapper>
      </ContentWrapper>
    </ListWrapper>
  );
};

const ListWrapper = styled("div", {
  fontFamily: "$primary",
  marginTop: "$xxl",
  display: "flex",
  flexDirection: "column",
  padding: "$md",
  borderRadius: "$lg",
  backgroundColor: "$subtleBackground",
  alignContent: "space-between",
  gap: "$md",
  width: "100%",
  boxShadow: "$light",
});

const TitleContainer = styled("div", {
  display: "flex",
  alignItems: "start",
  marginTop: "$sm",
  marginBottom: "$sm",
  marginLeft: "$md",
  marginRight: "$md",
});

const ListTitle = styled("h1", {
  opacity: 0.8,
  alignSelf: "center",
  color: "$textPrimary",
  letterSpacing: "0.8px",
  fontWeight: 600,
  fontSize: "$xxl",
  fontFamily: "$primary",
});

const ContentWrapper = styled("div", {
  display: "flex",
  flexDirection: "column",
  alignItems: "start",
  padding: "$sm",
  borderRadius: "$lg",
  backgroundColor: "$background",
});

const ChecklistSelector = styled("div", {
  display: "flex",
  flexWrap: "wrap",
  gap: "$md",
  padding: "$sm",
});

const ChecklistButton = styled("button", {
  padding: "$sm $md",
  borderRadius: "$md",
  border: "1px solid $borderColor",
  backgroundColor: "$background",
  color: "$textPrimary",
  cursor: "pointer",
  fontWeight: 600,
  fontSize: "$sm",
  "&:hover": {
    backgroundColor: "$subtleBackground",
  },
  variants: {
    isSelected: {
      true: {
        backgroundColor: "$primaryColor",
        color: "$background",
        "&:hover": {
          backgroundColor: "$primaryColor",
          opacity: 0.8,
        },
      },
      false: {},
    },
  },
});

const CheckListContent = styled("div", {
  display: "flex",
  marginTop: "$sm",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  textAlign: "center",
  gap: "$md",
  padding: "$xl",
  border: "1px solid $borderColor",
  borderRadius: "$lg",
  boxShadow: "$slim",
});

const CheckListTitle = styled("h2", {
  maxWidth: '80%',
  fontSize: "$xl",
  color: "$textPrimary",
});

const CheckList = styled("div", {
  display: "flex",
  width: "100%",
  alignItems: "center",
});

const SmallBox = styled("div", {
  display: "flex",
  height: "70px",
});

export default CheckListDescription;
