import { useTranslations } from 'next-intl';

export default function useFormUbicationInfoOptions() {
  const typeOfRoadTranslations = useTranslations(
    'Admin.UsersPage.form.ubicationInformation.typeOfRoadOptions'
  );
  const propertyTypeTranslations = useTranslations(
    'Admin.UsersPage.form.ubicationInformation.propertyTypeOptions'
  );
  const blockTypeTranslations = useTranslations(
    'Admin.UsersPage.form.ubicationInformation.blockTypeOptions'
  );

  const typeOfRoadOptions = [
    {
      key: 'Calle',
      label: typeOfRoadTranslations('street'),
    },
    {
      key: 'Carrera',
      label: typeOfRoadTranslations('carrer'),
    },
    {
      key: 'Circular',
      label: typeOfRoadTranslations('circular'),
    },
    {
      key: 'Avenida',
      label: typeOfRoadTranslations('avenue'),
    },
    {
      key: 'Transversal',
      label: typeOfRoadTranslations('cross'),
    },
    {
      key: 'Diagonal',
      label: typeOfRoadTranslations('diagonal'),
    },
    {
      key: 'Vereda',
      label: typeOfRoadTranslations('sidewalk'),
    },
  ];

  const propertyTypeOptions = [
    {
      key: 'Casa',
      label: propertyTypeTranslations('house'),
    },
    {
      key: 'Apartamento',
      label: propertyTypeTranslations('apartment'),
    },
    {
      key: 'Oficina',
      label: propertyTypeTranslations('office'),
    },
    {
      key: 'Local',
      label: propertyTypeTranslations('local'),
    },
    {
      key: 'Ubanización',
      label: propertyTypeTranslations('urbanization'),
    },
    {
      key: 'Unidad',
      label: propertyTypeTranslations('unit'),
    },
    {
      key: 'Lote',
      label: propertyTypeTranslations('lot'),
    },
    {
      key: 'Finca',
      label: propertyTypeTranslations('farm'),
    },
    {
      key: 'Rancho',
      label: propertyTypeTranslations('ranch'),
    },
    {
      key: 'Bodega',
      label: propertyTypeTranslations('bunker'),
    },
    {
      key: 'Otro',
      label: propertyTypeTranslations('other'),
    },
  ];

  const blockTypeOptions = [
    {
      key: 'Manzana',
      label: blockTypeTranslations('square'),
    },
    {
      key: 'Bloque',
      label: blockTypeTranslations('block'),
    },
    {
      key: 'Zona',
      label: blockTypeTranslations('zone'),
    },
    {
      key: 'Habitación',
      label: blockTypeTranslations('room'),
    },
    {
      key: 'Interior',
      label: blockTypeTranslations('interior'),
    },
  ];

  return {
    typeOfRoadOptions,
    propertyTypeOptions,
    blockTypeOptions,
  };
}
