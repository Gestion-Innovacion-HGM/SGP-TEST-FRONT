import { useEffect, useState } from 'react';

import {
  DatePicker,
  DateValue,
  Input,
  Radio,
  RadioGroup,
  Select,
  SelectItem,
} from '@nextui-org/react';
import { useTranslations } from 'next-intl';

import { yearsOld } from '@/utils/utils';

import useFormPersonalInfoOptions from '../../../hooks/use-form-personal-info-options';
import { IUsers } from '../../../interfaces/users';

export default function PersonalInformationBlock({
  user,
  isEdit,
}: {
  user?: IUsers;
  isEdit?: boolean;
}) {
  const { genderOptions, documentTypeOptions, militaryCardClassOptions } =
    useFormPersonalInfoOptions();

  const [birthdate, setBirthdate] = useState<string>('');
  const [gender, setGender] = useState<string>('');
  const [hasMilitaryCard, setHasMilitaryCard] = useState(false);

  const t = useTranslations('Admin.UsersPage.form.personalInformation');

  useEffect(() => {
    if (user) {
      setBirthdate(user?.birthdate);
      setHasMilitaryCard(user?.militaryCard ? true : false);
    }
  }, [user]);

  return (
    <>
      <h5 className="font-medium leading-6">{t('label')}</h5>
      <div className="flex gap-5">
        <Input
          label={t('firstName.inputLabel')}
          placeholder={t('firstName.inputPlaceholder')}
          name="firstName"
          type="text"
          minLength={2}
          maxLength={16}
          labelPlacement="inside"
          classNames={{
            label: 'text-sm font-normal leading-6',
          }}
          defaultValue={user?.firstName}
          isRequired
        />
        <Input
          label={t('secondName.inputLabel')}
          placeholder={t('secondName.inputPlaceholder')}
          name="secondName"
          type="text"
          minLength={2}
          maxLength={16}
          labelPlacement="inside"
          classNames={{
            label: 'text-sm font-normal leading-6',
          }}
          defaultValue={user?.secondName}
        />
      </div>
      <div className="flex gap-5">
        <Input
          label={t('lastName.inputLabel')}
          placeholder={t('lastName.inputPlaceholder')}
          name="surname"
          type="text"
          minLength={2}
          maxLength={16}
          labelPlacement="inside"
          classNames={{
            label: 'text-sm font-normal leading-6',
          }}
          defaultValue={user?.surname}
          isRequired
        />
        <Input
          label={t('secondLastName.inputLabel')}
          placeholder={t('secondLastName.inputPlaceholder')}
          name="secondSurname"
          type="text"
          minLength={2}
          maxLength={16}
          labelPlacement="inside"
          classNames={{
            label: 'text-sm font-normal leading-6',
          }}
          defaultValue={user?.secondSurname}
          isRequired
        />
      </div>
      <Input
        label={t('email.inputLabel')}
        placeholder={t('email.inputPlaceholder')}
        name="email"
        type="email"
        labelPlacement="inside"
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        defaultValue={user?.email}
        isRequired
      />
      {isEdit && (
        <div>
          <p className="text-sm font-normal leading-6">{t('birthdate')}</p>
          <p className="text-sm">{user?.birthdate}</p>
        </div>
      )}
      <DatePicker
        label={t('birthdate')}
        name="birthdate"
        showMonthAndYearPickers
        labelPlacement="inside"
        onChange={(date) => setBirthdate(date?.toString())}
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        isRequired
      />
      {isEdit && (
        <input type="hidden" name="birthdate" value={user?.birthdate} />
      )}
      <Select
        label={t('gender.selectLabel')}
        placeholder={t('gender.selectPlaceholder')}
        className="w-full"
        name="sex"
        items={genderOptions}
        onChange={(e) => setGender(e.target.value)}
        labelPlacement="inside"
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        defaultSelectedKeys={user?.sex ? [user.sex] : undefined}
        isRequired
      >
        {(gender) => (
          <SelectItem key={gender.key} value={gender.key}>
            {gender.label}
          </SelectItem>
        )}
      </Select>
      <div className="flex gap-5">
        <Select
          label={t('identificationType.selectLabel')}
          placeholder={t('identificationType.selectPlaceholder')}
          className="w-full"
          name="idDocument.type"
          items={documentTypeOptions}
          labelPlacement="inside"
          classNames={{
            label: 'text-sm font-medium leading-6',
          }}
          defaultSelectedKeys={
            user?.idDocument.type ? [user.idDocument.type] : undefined
          }
          isRequired
        >
          {(documentType) => (
            <SelectItem key={documentType.key} value={documentType.key}>
              {documentType.label}
            </SelectItem>
          )}
        </Select>
        <Input
          label={t('identification.inputLabel')}
          placeholder={t('identification.inputPlaceholder')}
          name="idDocument.number"
          type="text"
          minLength={6}
          maxLength={16}
          labelPlacement="inside"
          classNames={{
            label: 'text-sm font-medium leading-6',
          }}
          defaultValue={user?.idDocument.number}
          isRequired
        />
      </div>
      {gender === 'Hombre' &&
        yearsOld(birthdate) >= 18 &&
        yearsOld(birthdate) < 29 && (
          <div className="flex gap-4">
            <RadioGroup
              label={t('hasMilitaryCard.label')}
              name="hasMilitaryCard"
              value={hasMilitaryCard ? 'si' : 'no'}
              onValueChange={(value) => setHasMilitaryCard(value === 'si')}
              defaultValue={user?.militaryCard?.class.length ? 'si' : 'no'}
            >
              <Radio value="no">{t('hasMilitaryCard.no')}</Radio>
              <Radio value="si">{t('hasMilitaryCard.yes')}</Radio>
            </RadioGroup>
          </div>
        )}
      {gender === 'Hombre' &&
        (hasMilitaryCard || yearsOld(birthdate) >= 29) && (
          <>
            <Select
              label={t('militaryCardClass.selectLabel')}
              placeholder={t('militaryCardClass.selectPlaceholder')}
              className="w-full"
              name="militaryCard.class"
              items={militaryCardClassOptions}
              labelPlacement="inside"
              classNames={{
                label: 'text-sm font-medium leading-6',
              }}
              defaultSelectedKeys={
                user?.militaryCard?.class
                  ? [user.militaryCard.class]
                  : undefined
              }
              isRequired
            >
              {(militaryCardClass) => (
                <SelectItem
                  key={militaryCardClass.key}
                  value={militaryCardClass.key}
                >
                  {militaryCardClass.label}
                </SelectItem>
              )}
            </Select>
            <Input
              label={t('militaryCardNumber.inputLabel')}
              placeholder={t('militaryCardNumber.inputPlaceholder')}
              name="militaryCard.number"
              type="text"
              minLength={10}
              maxLength={10}
              labelPlacement="inside"
              classNames={{
                label: 'text-sm font-medium leading-6',
              }}
              defaultValue={user?.militaryCard?.number}
              isRequired
            />
            <Input
              label={t('militaryCardDistrict.inputLabel')}
              placeholder={t('militaryCardDistrict.inputPlaceholder')}
              name="militaryCard.district"
              type="text"
              minLength={1}
              maxLength={2}
              labelPlacement="inside"
              classNames={{
                label: 'text-sm font-medium leading-6',
              }}
              defaultValue={user?.militaryCard?.district}
              isRequired
            />
          </>
        )}
    </>
  );
}
