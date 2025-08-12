import { Button } from '@nextui-org/react';

import AutocompleteSelector from '@/components/ui/autocomplete-selector';

import { IServicesLocations } from '../../interfaces/services';

export default function AddLocation({
  towers,
  floors,
  locations,
  setLocations,
  towerValue,
  setTowerValue,
  floorValue,
  setFloorValue,
  towerLabel,
  floorLabel,
  addBtn,
  removeBtn,
}: IServicesLocations) {
  const addLocation = () => {
    setLocations([...locations, { tower: '', floor: '' }]);
    setTowerValue([...towerValue, '']);
    setFloorValue([...floorValue, '']);
  };

  const removeLocation = (index: number) => {
    const newLocations = locations.filter((_, i) => i !== index);
    setLocations(newLocations);
    const newTowerValue = towerValue.filter((_, i) => i !== index);
    setTowerValue(newTowerValue);
    const newFloorValue = floorValue.filter((_, i) => i !== index);
    setFloorValue(newFloorValue);
  };

  const handleTowerChange = (value: string, index: number) => {
    const newTowerValue = [...towerValue];
    newTowerValue[index] = value;
    setTowerValue(newTowerValue);

    const newLocations = [...locations];
    newLocations[index].tower = value;
    setLocations(newLocations);
  };

  const handleFloorChange = (value: string, index: number) => {
    const newFloorValue = [...floorValue];
    newFloorValue[index] = value;
    setFloorValue(newFloorValue);

    const newLocations = [...locations];
    newLocations[index].floor = value;
    setLocations(newLocations);
  };

  return (
    <div className="flex flex-col gap-3 border-2 border-[#27272A] rounded-xl p-3">
      {locations.map((_, index) => (
        <div key={index} className="flex items-center gap-3">
          <AutocompleteSelector
            label={towerLabel}
            data={towers}
            selectedData={towerValue[index]}
            setSelectedData={handleTowerChange}
            param="tower"
            index={index}
          />
          <AutocompleteSelector
            label={floorLabel}
            data={floors}
            selectedData={floorValue[index]}
            setSelectedData={handleFloorChange}
            param="floor"
            index={index}
          />
          <Button
            color="danger"
            type="button"
            onClick={() => removeLocation(index)}
          >
            {removeBtn}
          </Button>
        </div>
      ))}
      <Button variant="flat" type="button" size="sm" onClick={addLocation}>
        {addBtn}
      </Button>
    </div>
  );
}
