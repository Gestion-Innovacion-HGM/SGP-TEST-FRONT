import { useCallback, useEffect, useMemo, useState } from 'react';

import { Selection } from '@nextui-org/react';
import axios from 'axios';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { IProfiles } from '../../profiles/interfaces/profiles';
import { IServices } from '../../services/interfaces/services';

export default function useFormStates() {
  const { replace } = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const params = useMemo(
    () => new URLSearchParams(searchParams.toString()),
    [searchParams]
  );

  const [rolesValues, setRolesValues] = useState<Selection>(new Set([]));
  const [services, setServices] = useState<IServices[]>([]);
  const [servicesValues, setServicesValues] = useState<string[]>([]);
  const [hiringValue, setHiringValue] = useState<string[]>([]);
  const [groupValue, setGroupValue] = useState<string>('');
  const [profileValue, setProfileValue] = useState<string[]>([]);

  const profiles = services
    .filter((service) => servicesValues.includes(service.name))
    ?.map((service) => service?.profiles)
    ?.flat()
    ?.reduce((acc: IProfiles[], curr) => {
      if (!acc.some((profile) => profile?.name === curr?.name)) {
        acc.push(curr);
      }

      return acc;
    }, []);

  const onChangeDepartment = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      params.set('department', e.target.value);
      replace(`${pathname}?${params.toString()}`);
    },
    [pathname, params, replace]
  );

  useEffect(() => {
    return () => {
      params.delete('department');
      replace(`${pathname}?${params.toString()}`);
    };
  }, []);

  useEffect(() => {
    if (groupValue && groupValue?.length > 0) {
      const getServicesByGroup = async () => {
        const { data } = await axios.get(
          `/admin/users/api/group/${groupValue}`
        );
        return setServices(data);
      };
      getServicesByGroup();
      setServicesValues([]);
    }
  }, [groupValue]);

  return {
    rolesValues,
    setRolesValues,
    services,
    servicesValues,
    setServicesValues,
    hiringValue,
    setHiringValue,
    groupValue,
    setGroupValue,
    profileValue,
    setProfileValue,
    profiles,
    onChangeDepartment,
  };
}
