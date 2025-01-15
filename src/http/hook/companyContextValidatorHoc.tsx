import { useCompany } from "@/components/Contexts/CompanyContext";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export const withCompanyValidation = <P extends object>(
  WrappedComponent: React.ComponentType<P>
): React.FC<P> => {
  const ComponentWithValidation: React.FC<P> = (props) => {
    const { company } = useCompany();
    const router = useRouter();
    const [isAllowed, setIsAllowed] = useState(false);

    useEffect(() => {
      const publicRoutes = ["/", "/create-account", "/generic-list"];

      if (publicRoutes.includes(router.pathname)) {
        setIsAllowed(true);
        return;
      }

      if (!company) {
        router.replace("/");
      } else {
        setIsAllowed(true);
      }
    }, [company, router]);

    if (!isAllowed) {
      return null;
    }

    return <WrappedComponent {...props} />;
  };

  return ComponentWithValidation;
};
