import { Input, Select, SelectItem, Textarea } from '@nextui-org/react';
import { useTranslations } from 'next-intl';

import useFormUbicationInfoOptions from '../../../hooks/use-form-ubication-info-options';
import { IUserUbicationBlock, IUsers } from '../../../interfaces/users';

export default function UbicationInformationBlock({
  user,
  departments,
  municipalities,
  onChangeDepartment,
}: IUserUbicationBlock & { user?: IUsers }) {
  const { typeOfRoadOptions, propertyTypeOptions, blockTypeOptions } =
    useFormUbicationInfoOptions();

  const t = useTranslations('Admin.UsersPage.form.ubicationInformation');

  return (
    <>
      <h5 className="font-medium leading-6">{t('label')}</h5>
      <div className="flex gap-5">
        <Select
          label={t('department.selectLabel')}
          placeholder={t('department.selectPlaceholder')}
          className="w-full"
          name="address.state"
          onChange={onChangeDepartment}
          labelPlacement="inside"
          classNames={{
            label: 'text-sm font-medium leading-6',
          }}
          defaultSelectedKeys={
            user?.address.state ? [user.address.state] : undefined
          }
          isRequired
        >
          {departments?.map((department) => (
            <SelectItem key={department} value={department}>
              {department}
            </SelectItem>
          ))}
        </Select>
        <Select
          label={t('city.selectLabel')}
          placeholder={t('city.selectPlaceholder')}
          className="w-full"
          name="address.municipality"
          labelPlacement="inside"
          classNames={{
            label: 'text-sm font-medium leading-6',
          }}
          defaultSelectedKeys={
            user?.address.municipality ? [user.address.municipality] : undefined
          }
          isRequired
        >
          {municipalities?.map((city) => (
            <SelectItem key={city} value={city}>
              {city}
            </SelectItem>
          ))}
        </Select>
      </div>
      <div className="flex flex-col gap-5">
        <Select
          label={t('typeOfRoad.selectLabel')}
          placeholder={t('typeOfRoad.selectPlaceholder')}
          name="address.typeOfRoad"
          items={typeOfRoadOptions}
          labelPlacement="inside"
          classNames={{
            label: 'text-sm font-normal leading-6',
          }}
          defaultSelectedKeys={
            user?.address.typeOfRoad ? [user.address.typeOfRoad] : undefined
          }
          isRequired
        >
          {(typeOfRoad) => (
            <SelectItem key={typeOfRoad.key} value={typeOfRoad.key}>
              {typeOfRoad.label}
            </SelectItem>
          )}
        </Select>
        <div className="flex items-center gap-2">
          <Input
            placeholder={t('principalAddress.inputPlaceholder')}
            name="address.firstAddressField"
            type="text"
            labelPlacement="inside"
            classNames={{
              inputWrapper: 'rounded-r-none',
              label: 'text-sm font-normal leading-6',
            }}
            defaultValue={user?.address.firstAddressField}
          />
          <span>#</span>
          <Input
            placeholder={t('secondAddress.inputPlaceholder')}
            name="address.secondAddressField"
            type="text"
            labelPlacement="inside"
            classNames={{
              inputWrapper: 'rounded-r-none rounded-l-none',
              label: 'text-sm font-normal leading-6',
            }}
            defaultValue={user?.address.secondAddressField}
          />
          <span>-</span>
          <Input
            placeholder={t('thirdAddress.inputPlaceholder')}
            name="address.thirdAddressField"
            type="text"
            labelPlacement="inside"
            classNames={{
              inputWrapper: 'rounded-l-none',
              label: 'text-sm font-normal leading-6',
            }}
            defaultValue={user?.address.thirdAddressField}
          />
        </div>
      </div>
      <Input
        label={t('neighboordhood.inputLabel')}
        placeholder={t('neighboordhood.inputPlaceholder')}
        name="address.neighborhood"
        labelPlacement="inside"
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        defaultValue={user?.address.neighborhood}
        isRequired
      />
      <div className="flex">
        <Select
          label={t('propertyType.selectLabel')}
          placeholder={t('propertyType.selectPlaceholder')}
          name="address.propertyType"
          items={propertyTypeOptions}
          labelPlacement="inside"
          className="w-2/3"
          classNames={{
            trigger: 'rounded-r-none',
            label: 'text-sm font-normal leading-6',
          }}
          defaultSelectedKeys={
            user?.address.propertyType ? [user.address.propertyType] : undefined
          }
        >
          {(propertyType) => (
            <SelectItem key={propertyType.key} value={propertyType.key}>
              {propertyType.label}
            </SelectItem>
          )}
        </Select>
        <Input
          label={t('propertyTypeName.inputLabel')}
          placeholder={t('propertyTypeName.inputPlaceholder')}
          name="address.namePropertyType"
          labelPlacement="inside"
          classNames={{
            inputWrapper: 'rounded-l-none',
            label: 'text-sm font-normal leading-6',
          }}
          defaultValue={user?.address.namePropertyType}
        />
      </div>
      <div className="flex">
        <Select
          label={t('blockOrInterior.selectLabel')}
          placeholder={t('blockOrInterior.selectPlaceholder')}
          name="address.blockOrInterior"
          items={blockTypeOptions}
          labelPlacement="inside"
          className="w-2/3 truncate"
          classNames={{
            trigger: 'rounded-r-none',
            label: 'text-sm font-normal leading-6',
          }}
          defaultSelectedKeys={
            user?.address.blockOrInterior
              ? [user.address.blockOrInterior]
              : undefined
          }
        >
          {(blockType) => (
            <SelectItem key={blockType.key} value={blockType.key}>
              {blockType.label}
            </SelectItem>
          )}
        </Select>
        <Input
          label={t('blockOrInteriorName.inputLabel')}
          placeholder={t('blockOrInteriorName.inputPlaceholder')}
          name="address.blockOrInteriorName"
          type="text"
          labelPlacement="inside"
          classNames={{
            inputWrapper: 'rounded-l-none',
            label: 'text-sm font-normal leading-6',
          }}
          defaultValue={user?.address.blockOrInteriorName}
        />
      </div>
      <Textarea
        label={t('observation.inputLabel')}
        placeholder={t('observation.inputPlaceholder')}
        name="address.observation"
        type="text"
        labelPlacement="inside"
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        defaultValue={user?.address.observation}
      />
    </>
  );
}
