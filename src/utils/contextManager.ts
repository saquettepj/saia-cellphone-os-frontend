let setEmailConfirmationRequested: ((newStatus: string) => void) | null = null;

export const setGlobalEmailConfirmationUpdater = (
  updater: (newStatus: string) => void
) => {
  setEmailConfirmationRequested = updater;
};

export const updateEmailConfirmationStatus = (newStatus: string) => {
  if (setEmailConfirmationRequested) {
    setEmailConfirmationRequested(newStatus);
  }
};
