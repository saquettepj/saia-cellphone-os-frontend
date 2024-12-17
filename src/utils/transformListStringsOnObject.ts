import { ICheckList } from "@/interfaces/ICheckList";

export const transformListStringsOnObject = (lists: string[] | undefined): ICheckList[] => {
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