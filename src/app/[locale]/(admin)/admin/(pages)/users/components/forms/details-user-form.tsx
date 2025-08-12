import { Input, Textarea } from '@nextui-org/react';
import { useTranslations } from 'next-intl';

import { IUsers } from '../../interfaces/users';

export default function DetailsUserForm({ user }: { user: IUsers }) {
  const personalInfoTranslations = useTranslations(
    'Admin.UsersPage.form.personalInformation'
  );
  const ubicationInfoTranslations = useTranslations(
    'Admin.UsersPage.form.ubicationInformation'
  );

  return (
    <form className="flex flex-col gap-5">
      <h5 className="font-medium leading-6">
        {personalInfoTranslations('label')}
      </h5>
      <div className="flex gap-5">
        <Input
          label={personalInfoTranslations('firstName.inputLabel')}
          classNames={{
            label: 'text-sm font-normal leading-6',
          }}
          defaultValue={user?.firstName}
          isDisabled
        />
        <Input
          label={personalInfoTranslations('secondName.inputLabel')}
          classNames={{
            label: 'text-sm font-normal leading-6',
          }}
          defaultValue={user?.secondName}
          isDisabled
        />
      </div>
      <div className="flex gap-5">
        <Input
          label={personalInfoTranslations('lastName.inputLabel')}
          classNames={{
            label: 'text-sm font-normal leading-6',
          }}
          defaultValue={user?.surname}
          isDisabled
        />
        <Input
          label={personalInfoTranslations('secondLastName.inputLabel')}
          classNames={{
            label: 'text-sm font-normal leading-6',
          }}
          defaultValue={user?.secondSurname}
          isDisabled
        />
      </div>
      <Input
        label={personalInfoTranslations('email.inputLabel')}
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        defaultValue={user?.email}
        isDisabled
      />
      <Input
        label={personalInfoTranslations('birthdate')}
        defaultValue={user.birthdate}
        isDisabled
      />
      <Input
        label={personalInfoTranslations('gender.selectLabel')}
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        defaultValue={user?.sex}
        isDisabled
      />
      <div className="flex gap-5">
        <Input
          label={personalInfoTranslations('identificationType.selectLabel')}
          classNames={{
            label: 'text-sm font-medium leading-6',
          }}
          defaultValue={user?.idDocument.type}
          isDisabled
        />
        <Input
          label={personalInfoTranslations('identification.inputLabel')}
          classNames={{
            label: 'text-sm font-medium leading-6',
          }}
          defaultValue={user?.idDocument.number}
          isDisabled
        />
      </div>
      {user.militaryCard?.class && (
        <>
          <Input
            label={personalInfoTranslations('militaryCardClass.selectLabel')}
            classNames={{
              label: 'text-sm font-medium leading-6',
            }}
            defaultValue={user?.militaryCard?.class}
            isDisabled
          />
          <Input
            label={personalInfoTranslations('militaryCardNumber.inputLabel')}
            classNames={{
              label: 'text-sm font-medium leading-6',
            }}
            defaultValue={user?.militaryCard?.number}
            isDisabled
          />
          <Input
            label={personalInfoTranslations('militaryCardDistrict.inputLabel')}
            classNames={{
              label: 'text-sm font-medium leading-6',
            }}
            defaultValue={user?.militaryCard?.district}
            isDisabled
          />
        </>
      )}
      <>
        <h5 className="font-medium leading-6">
          {ubicationInfoTranslations('label')}
        </h5>
        <div className="flex gap-5">
          <Input
            label={ubicationInfoTranslations('department.selectLabel')}
            classNames={{
              label: 'text-sm font-medium leading-6',
            }}
            defaultValue={user?.address.state}
            isDisabled
          />
          <Input
            label={ubicationInfoTranslations('city.selectLabel')}
            defaultValue={user?.address.municipality}
            isDisabled
          />
        </div>
        <div className="flex flex-col gap-5">
          <Input
            label={ubicationInfoTranslations('typeOfRoad.selectLabel')}
            defaultValue={user?.address.typeOfRoad}
            isDisabled
          />
          <div className="flex items-center gap-2">
            <Input
              classNames={{
                inputWrapper: 'rounded-r-none',
                label: 'text-sm font-normal leading-6',
              }}
              defaultValue={user?.address.firstAddressField}
              isDisabled
            />
            <span>#</span>
            <Input
              classNames={{
                inputWrapper: 'rounded-r-none rounded-l-none',
                label: 'text-sm font-normal leading-6',
              }}
              defaultValue={user?.address.secondAddressField}
              isDisabled
            />
            <span>-</span>
            <Input
              classNames={{
                inputWrapper: 'rounded-l-none',
                label: 'text-sm font-normal leading-6',
              }}
              defaultValue={user?.address.thirdAddressField}
              isDisabled
            />
          </div>
        </div>
        <Input
          classNames={{
            label: 'text-sm font-normal leading-6',
          }}
          defaultValue={user?.address.neighborhood}
          isDisabled
        />
        <div className="flex">
          <Input
            label={ubicationInfoTranslations('propertyType.selectLabel')}
            className="w-2/3"
            classNames={{
              inputWrapper: 'rounded-r-none',
              label: 'text-sm font-normal leading-6',
            }}
            defaultValue={user?.address.namePropertyType}
            isDisabled
          />
          <Input
            label={ubicationInfoTranslations('propertyTypeName.inputLabel')}
            classNames={{
              inputWrapper: 'rounded-l-none',
              label: 'text-sm font-normal leading-6',
            }}
            defaultValue={user?.address.namePropertyType}
            isDisabled
          />
        </div>
        <div className="flex">
          <Input
            label={ubicationInfoTranslations('blockOrInterior.selectLabel')}
            className="w-2/3 truncate"
            classNames={{
              inputWrapper: 'rounded-r-none',
              label: 'text-sm font-normal leading-6',
            }}
            defaultValue={user?.address.blockOrInteriorName}
            isDisabled
          />
          <Input
            label={ubicationInfoTranslations('blockOrInteriorName.inputLabel')}
            classNames={{
              inputWrapper: 'rounded-l-none',
              label: 'text-sm font-normal leading-6',
            }}
            defaultValue={user?.address.blockOrInteriorName}
            isDisabled
          />
        </div>
        <Textarea
          label={ubicationInfoTranslations('observation.inputLabel')}
          classNames={{
            label: 'text-sm font-normal leading-6',
          }}
          defaultValue={user?.address.observation}
          isDisabled
        />
      </>
    </form>
  );
}
