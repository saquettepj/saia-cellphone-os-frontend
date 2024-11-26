import { TableVisibilityProvider } from "@/components/Contexts/AttendantTableVisibilityContext";
import UserPage from "@/components/Pages/UserPage";

export default function User() {
  return <TableVisibilityProvider><UserPage/></TableVisibilityProvider>
}