import React, { useState } from "react";
import { styled } from "@/styles";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";
import { translate } from "@/i18n/translate";
import { useLocale } from "../Contexts/LocaleContext";
import { ICompany } from "@/interfaces/ICompany";
import GridContentWrapper from "../GridContentWrapper";
import { ICheckList } from "@/interfaces/ICheckList";
import CheckboxWithLabel from "../CheckboxWithLabel";

interface CheckListDescriptionProps {
  companyData: ICompany | undefined;
  onChecklistUpdate: (responses: Record<string, boolean>) => void;
}

const CheckListDescription: React.FC<CheckListDescriptionProps> = ({
  companyData,
  onChecklistUpdate,
}) => {
  const { locale } = useLocale();

  const mock = [
    '{"name":"Celulares","input":["Riscado?", "Trincado?", "Molhado?"],"pin":false}',
    '{"name":"Eletrônicos","input":["Ligado?", "Completos?"],"pin":true}',
  ];

  const formatDataToObject = (lists: string[] | undefined): ICheckList[] => {
    if (!lists || lists.length < 1) return [];
    return lists
      .map((item) => {
        try {
          return JSON.parse(item) as ICheckList;
        } catch (error) {
          return null;
        }
      })
      .filter((item): item is ICheckList => item !== null);
  };

  const checklists = formatDataToObject(mock);

  const [selectedChecklistNames, setSelectedChecklistNames] = useState<string[]>(
    checklists.filter((checklist) => checklist.pin).map((checklist) => checklist.name)
  );

  const [responses, setResponses] = useState<Record<string, boolean>>({});

  const handleCheckboxChange = (input: string, checked: boolean) => {
    setResponses((prev) => {
      const updated = { ...prev, [input]: checked };
      onChecklistUpdate(updated);
      return updated;
    });
  };

  const toggleChecklistSelection = (name: string) => {
    setSelectedChecklistNames((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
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
              isSelected={selectedChecklistNames.includes(checklist.name)}
              onClick={() => toggleChecklistSelection(checklist.name)}
            >
              {checklist.name}
            </ChecklistButton>
          ))}
        </ChecklistSelector>
        <GridContentWrapper columnQuantity={2}>
          {checklists
            .filter((checklist) => selectedChecklistNames.includes(checklist.name))
            .map((item, index) => (
              <CheckListContent key={index}>
                <CheckListTitle>{item.name}</CheckListTitle>
                <CheckList>
                  <GridContentWrapper columnQuantity={2}>
                    {item.input.map((input, index) => (
                      <CheckboxWithLabel
                        key={index}
                        label={input}
                        clickableLabel={false}
                        checked={responses[input] || false}
                        onChange={(checked) => handleCheckboxChange(input, checked)}
                      />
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
});

const CheckListTitle = styled("h2", {
  fontWeight: 600,
  fontSize: "$xl",
  color: "$textPrimary",
});

const CheckList = styled("div", {
  display: "flex",
  width: "100%",
  alignItems: "center",
});

export default CheckListDescription;
