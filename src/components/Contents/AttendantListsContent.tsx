import React, { useEffect, useState, useRef } from "react";
import { styled } from "@/styles";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";
import { translate } from "@/i18n/translate";
import Loading from "../Loading";
import { ICompany } from "@/interfaces/ICompany";
import { useLocale } from "../Contexts/LocaleContext";
import { getCompany, updateCheckList } from "@/http/routes/company.routes";
import { useCompany } from "../Contexts/CompanyContext";
import GridContentWrapper from "../GridContentWrapper";
import CheckboxWithLabel from "../CheckboxWithLabel";
import { animations } from "@/styles/animations";
import { ICheckList } from "@/interfaces/ICheckList";
import { transformListStringsOnObject } from "@/utils/transformListStringsOnObject";
import CustomButton from "../CustomButton";
import InputField from "../InputField";
import { UpdateListArrayValidator, UpdateListsValidatorData } from "@/validators/UpdateListsValidator";
import { toast } from "react-toastify";
import { handleZodErrorsOnArray } from "@/utils/handleZodErrorsOnArray";
import ErrorText from "../ErrorText";
import OverFlowTextView from "../OverFlowTextView";

interface AttendantListsContentProps {}

const AttendantListsContent: React.FC<AttendantListsContentProps> = () => {
  const { company } = useCompany();
  const { locale } = useLocale();
  const [isLoaded, setIsLoaded] = useState(false);
  const [lists, setLists] = useState<ICheckList[]>([]);
  const [listErrors, setListErrors] = useState<{ name?: string; input?: string }[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [deleteIndex, setDeleteIndex] = useState<number | null>(null);
  const [companyData, setCompanyData] = useState<ICompany>();
  const [isMobile, setIsMobile] = useState(false);
    
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const loadCompanyData = async () => {
    setIsLoaded(false);
    if (company?.id) {
      try {
        const response = await getCompany(company.id);
        setCompanyData(response.company);
        const checklists = transformListStringsOnObject((response?.company?.lists || []));
        setLists(checklists);
      } catch {}
    }
    setIsLoaded(true);
  };

  useEffect(() => {
    loadCompanyData();
  }, []);

  const handleAddList = () => {
    const newFieldText = translate(locale, TranslationKeysEnum.NEW_FIELD)
    const newList: ICheckList = {
      name: translate(locale, TranslationKeysEnum.NEW_LIST),
      input: [`${newFieldText} 1`, `${newFieldText} 2`, `${newFieldText} 3`],
      pin: false,
    };
    setLists((prev) => [...prev, newList]);
    setListErrors((prev) => [...prev, {}]);
    setEditIndex(lists.length);
  };

  const handleEditPin = async (listIndex: number) => {
    setLists((prevLists) => {
      const updatedLists = prevLists.map((list, idx) =>
        idx === listIndex ? { ...list, pin: !list.pin } : list
      );
      
      handleConfirmEdit(updatedLists)
      return updatedLists;
    });
  };

  const handleDeleteList = async (listIndex: number) => {
    setLists((prevLists) => {
      const updatedLists = prevLists.filter((_, idx) => idx !== listIndex);
      handleConfirmEdit(updatedLists);
      setDeleteIndex(null)
      return updatedLists;
    });
  };

  const handleAddInput = (listIndex: number) => {
    setLists((prev) => {
      const updated = [...prev];
      updated[listIndex].input.push(`Novo Campo ${updated[listIndex].input.length + 1}`);
      return updated;
    });
    setListErrors((prev) => {
      const updatedErrors = [...prev];
      updatedErrors[listIndex] = { ...updatedErrors[listIndex], input: undefined };
      return updatedErrors;
    });
  };

  const handleRemoveInput = (listIndex: number, inputIndex: number) => {
    setLists((prevLists) => {
      const updatedLists = [...prevLists];
      updatedLists[listIndex].input = updatedLists[listIndex].input.filter(
        (_, idx) => idx !== inputIndex
      );
  
      if (updatedLists[listIndex].input.length === 0) {
        updatedLists[listIndex].input.push("");
      }
  
      return updatedLists;
    });
  
    setListErrors((prevErrors) => {
      const updatedErrors = [...prevErrors];
      updatedErrors[listIndex] = { ...updatedErrors[listIndex], input: undefined };
      return updatedErrors;
    });
  };  

  const handleEditName = (listIndex: number, newName: string) => {
    setLists((prev) =>
      prev.map((list, idx) => (idx === listIndex ? { ...list, name: newName } : list))
    );
    setListErrors((prev) => {
      const updatedErrors = [...prev];
      updatedErrors[listIndex] = { ...updatedErrors[listIndex], name: undefined };
      return updatedErrors;
    });
  };

  const handleEditInput = (listIndex: number, inputIndex: number, value: string) => {
    setLists((prev) =>
      prev.map((list, idx) =>
        idx === listIndex
          ? {
              ...list,
              input: list.input.map((item, idx2) => (idx2 === inputIndex ? value : item)),
            }
          : list
      )
    );
  
    setListErrors((prev) => {
      const updatedErrors = [...prev];
      updatedErrors[listIndex] = {
        ...updatedErrors[listIndex],
        input: value.trim() === "" ? translate(locale, TranslationKeysEnum.VALIDATION_ALL_FIELDS_REQUIRED) : undefined,
      };
      return updatedErrors;
    });
  };

  const handleConfirmEdit = async (data: ICheckList[]) => {
    try {
      if (listErrors.some((error) => error?.input)) {
        return
      }

      UpdateListArrayValidator.parse(data);

      await updateCheckList(data);

      toast.success(translate(locale, TranslationKeysEnum.SUCCESS_DATA_UPDATED));

      setEditIndex(null);
      setListErrors([]);
      loadCompanyData()
    } catch (err) {
      handleZodErrorsOnArray<UpdateListsValidatorData>(locale, err, setListErrors);
    }
  };

  const handleCancelEdit = () => {
    if (editIndex !== null) {
      loadCompanyData();
      setEditIndex(null);
      setListErrors([]);
    }
  };

  if (!isLoaded) {
    return (<ContentArea>
      <DashboardTitle>{translate(locale, TranslationKeysEnum.LIST_PANEL)}</DashboardTitle>
      <MarginWrapper><Loading isLoading={!isLoaded} size="lg" /></MarginWrapper>
      </ContentArea>) 
    } else {
    return (
      <>
        <ContentArea>
          <DashboardTitle>{translate(locale, TranslationKeysEnum.LIST_PANEL)}</DashboardTitle>
          <Content>
            <GridContentWrapper columnQuantity={isMobile ? 1 : 2}>
              {lists.map((list, index) => (
                <CheckListContent key={index} error={listErrors.some((error) => error?.name || error?.input)}>

                  {(editIndex === null) && (deleteIndex === null) && <FavoriteImageWrapper onMouseDown={() => handleEditPin(index)} isFavorite={!!list?.pin}>
                    <FavoriteImage src={"/images/heartIcon.png"} alt="Favorite item" />
                  </FavoriteImageWrapper>}
                  {(editIndex === null) && (deleteIndex === null)  && <AddImageWrapper onMouseDown={(editIndex === null) ? () => setEditIndex(index) : () => {}} isEditing={!(editIndex === null)}>
                    <AddImage src={"/images/editIcon.png"} alt="Edit item" />
                  </AddImageWrapper>}
                  {(editIndex === null) && (deleteIndex === null) && <RemoveImageWrapper onMouseDown={() => setDeleteIndex(index)}>
                    <RemoveImage src={"/images/trashRedIcon.png"} alt="Remove item" />
                  </RemoveImageWrapper>}

                  {(deleteIndex !== null && deleteIndex === index) ? (
                    <DeleteConfirmationWrapper>
                      <CustomButton
                        marginOff
                        text={translate(locale, TranslationKeysEnum.DELETE_LABEL)}
                        variant="danger"
                        onClick={() => handleDeleteList(index)}
                      />
                      <CustomButton
                        marginOff
                        text={translate(locale, TranslationKeysEnum.CANCEL)}
                        variant="secondary"
                        onClick={() => setDeleteIndex(null)}
                      />
                    </DeleteConfirmationWrapper>
                  ) : (<>
                    {editIndex === index ? (
                      <SmallWrapper>
                        <InputField
                          value={list.name}
                          onChange={(value) => handleEditName(index, value)}
                          marginOff
                          error={listErrors[index]?.name}
                        />
                      </SmallWrapper>
                    ) : (
                      <CheckListTitle>{<OverFlowTextView value={list.name} maxLength={23} size="md" fontSize="xl"/>}</CheckListTitle>
                    )}

                    <CheckList>
                      <GridContentWrapper columnQuantity={isMobile ? 1 : 2}>
                        {list.input.map((input, inputIndex) =>
                          editIndex === index ? (
                            <InputFieldWithButtonWrapper>
                              <InputField
                                key={inputIndex}
                                value={input}
                                onChange={(value) => handleEditInput(index, inputIndex, value)}
                              />
                              <RemoveInputIcon
                                disabled={lists[editIndex].input.length <= 1}
                                src={"/images/trashRedIcon.png"} 
                                alt="Remove item"
                                onMouseDown={
                                  !(lists[editIndex].input.length <= 1)
                                    ? (event) => {
                                        event.stopPropagation();
                                        handleRemoveInput(index, inputIndex);
                                      }
                                    : () => {}
                                } 
                              />
                            </InputFieldWithButtonWrapper>
                          ) : (
                            <SmallBox>
                              <CheckboxWithLabel
                                marginTop="none"
                                key={inputIndex}
                                label={input}
                                checked={false}
                                onChange={() => {}}
                              />
                            </SmallBox>
                          )
                        )}
                        {editIndex === index && (
                          <AddInputIcon
                            src="/images/addIcon.png"
                            alt="Add input"
                            onMouseDown={(event) => {
                              event.stopPropagation();
                              handleAddInput(index);
                            }}
                          />
                        )}
                      </GridContentWrapper>
                    </CheckList>

                    {editIndex === index && (
                      <ButtonContent>
                        <CustomButton
                          text={translate(locale, TranslationKeysEnum.CONFIRM)}
                          disabled={listErrors.some((error) => error?.input)}
                          size="max"
                          variant="primary"
                          onClick={() => handleConfirmEdit(lists)}
                        />
                        <CustomButton
                          text={translate(locale, TranslationKeysEnum.CANCEL)}
                          size="max"
                          variant="secondary"
                          onClick={handleCancelEdit}
                        />
                      </ButtonContent>
                    )}
                  </>)}
                  {listErrors[index]?.input && <ErrorWrapper><ErrorText text={(listErrors[index]?.input || '')} /></ErrorWrapper>}
                  </CheckListContent>
                ))}

              {editIndex === null && (
                <CheckListContent>
                  <AddChecklistIcon
                    src="/images/addIcon.png"
                    alt="Add list"
                    onMouseDown={(event) => {
                      event.stopPropagation();
                      handleAddList();
                    }}
                  />
                </CheckListContent>
              )}
            </GridContentWrapper>
          </Content>
        </ContentArea>
      </>
    );
  }
};

const ContentArea = styled("div", {
  display: "flex",
  flexDirection: "column",
  fontFamily: "$primary",

  '@media (max-width: 768px)': {
    marginRight: '$xxxl',
  },
});

const DashboardTitle = styled("h1", {
  color: "$textPrimary",
  letterSpacing: "-0.11px",
  fontFamily: "$primary",
  fontWeight: 700,
  fontSize: "$xxl",

  '@media (max-width: 768px)': {
    fontSize: '$xl',
  },
});

const MarginWrapper = styled("div", {
  marginTop: '25%'
});

const Content = styled("div", {
  display: "flex",
  maxWidth: "600px",
  flexDirection: "column",
  marginTop: "$xl",
  animation: `${animations.fadeInDown} 0.4s ease-in-out forwards`,

  '@media (max-width: 768px)': {
    maxWidth: "400px",
    marginTop: "$lg",
  },
});

const CheckListContent = styled("div", {
  display: "flex",
  minWidth: "550px",
  backgroundColor: '$background',
  overflow: 'auto',
  position: "relative",
  marginTop: "$sm",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "flex-start",
  width: "100%",
  height: "520px",
  textAlign: "center",
  gap: "$md",
  padding: "$xl",
  boxShadow: "$slim",
  borderRadius: "$lg",
  variants: {
    error: {
      true: {
        borderColor: '$error',
      },
    },
  },

  '@media (max-width: 768px)': {
    minWidth: "350px",
  },
});

const AddImageWrapper = styled("div", {
  display: "flex",
  position: "absolute",
  right: "50px",
  top: "$sm",
  justifyContent: "center",
  borderRadius: "$rounded",
  width: "50px",
  height: "50px",
  alignItems: "center",
  cursor: "pointer",
  pointerEvents: "all",
  variants: {
    isEditing: {
      true: { opacity: 0.4, cursor: 'unset' }
    }
  }
});

const AddImage = styled("img", {
  width: "32px",
  height: "32px",
  "&:hover": {
    animation: `${animations.scaleUp} 0.3s forwards`,
  },
  "&:not(:hover)": {
    animation: `${animations.scaleDown} 0.3s forwards`,
  },
});

const FavoriteImageWrapper = styled("div", {
  display: "flex",
  position: "absolute",
  left: "$xs",
  top: "$sm",
  justifyContent: "center",
  borderRadius: "$rounded",
  width: "50px",
  height: "50px",
  alignItems: "center",
  cursor: "pointer",
  pointerEvents: "all",
  filter: 'grayscale(100%)',
  variants: {
    isFavorite: {
      true: { filter: 'unset',}
    }
  }
});

const FavoriteImage = styled("img", {
  width: "32px",
  height: "32px",
  "&:hover": {
    animation: `${animations.scaleUp} 0.3s forwards`,
  },
  "&:not(:hover)": {
    animation: `${animations.scaleDown} 0.3s forwards`,
  },
});

const RemoveImageWrapper = styled("div", {
  display: "flex",
  position: "absolute",
  right: "$xs",
  top: "$sm",
  justifyContent: "center",
  borderRadius: "$rounded",
  width: "50px",
  height: "50px",
  alignItems: "center",
  cursor: "pointer",
  pointerEvents: "all",
});

const RemoveImage = styled("img", {
  width: "32px",
  height: "32px",
  "&:hover": {
    animation: `${animations.scaleUp} 0.3s forwards`,
  },
  "&:not(:hover)": {
    animation: `${animations.scaleDown} 0.3s forwards`,
  },
});

const SmallWrapper = styled("div", {
  display: "flex",
  width: "50%",
  alignItems: "center",
});

const SmallBox = styled("div", {
  display: "flex",
  height: "70px",
});

const CheckListTitle = styled("h2", {
  maxWidth: '70%',
  fontSize: "$xl",
  color: "$textPrimary",
});

const CheckList = styled("div", {
  display: "flex",
  marginTop: '$md',
  width: "100%",
  alignItems: "center",
});

const InputFieldWithButtonWrapper = styled("div", {
  display: "flex",
  width: "100%",
  alignItems: "center",
});

const ButtonContent = styled("div", {
  display: "flex",
  width: "100%",
  alignItems: "center",
  justifyItems: 'flex-end',
  gap: "$md",
  marginTop: "auto",
});

const RemoveInputIcon = styled("img", {
  display: 'flex',
  alignSelf: 'flex-end',
  marginBottom: '12px',
  marginTop: '$xl',
  marginLeft: '8px',
  width: "25px",
  height: "25px",
  cursor: "pointer",
  pointerEvents: "all",
  "&:hover": {
    animation: `${animations.scaleUp} 0.3s forwards`,
  },
  "&:not(:hover)": {
    animation: `${animations.scaleDown} 0.3s forwards`,
  },
  variants: {
    disabled: {
      true: {
        opacity: 0.7,
        cursor: "unset",
        filter: 'grayscale(100%)',
        "&:hover": {
          animation: 'none'
        },
        "&:not(:hover)": {
          animation: 'none',
        },
      }
    }
  },
});

const AddInputIcon = styled("img", {
  display: 'flex',
  alignSelf: 'flex-end',
  marginBottom: '8px',
  marginTop: '$xl',
  marginLeft: 'auto',
  marginRight: 'auto',
  width: "35px",
  height: "35px",
  cursor: "pointer",
  pointerEvents: "all",
  "&:hover": {
    animation: `${animations.scaleUp} 0.3s forwards`,
  },
  "&:not(:hover)": {
    animation: `${animations.scaleDown} 0.3s forwards`,
  },
});

const AddChecklistIcon = styled("img", {
  display: 'flex',
  alignSelf: 'center',
  margin: 'auto 0',
  width: "55px",
  height: "55px",
  cursor: "pointer",
  pointerEvents: "all",
  "&:hover": {
    animation: `${animations.scaleUp} 0.3s forwards`,
  },
  "&:not(:hover)": {
    animation: `${animations.scaleDown} 0.3s forwards`,
  },
});

const DeleteConfirmationWrapper = styled("div", {
  display: "flex",
  height: '100%',
  flexDirection: "row",
  alignItems: "center",
  justifyItems: "center",
  gap: "$md",
  
  '@media (max-width: 768px)': {
    scale: 0.8,
  },
});

const ErrorWrapper = styled("div", {
  display: "flex",
  width: "100%",
  marginTop: '5px',
});

export default AttendantListsContent;
