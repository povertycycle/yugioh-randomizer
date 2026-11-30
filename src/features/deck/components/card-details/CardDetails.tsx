export const CardDetails = ({
  id,
  name,
  type,
  frameType,
  desc,
  race,
  card_prices,
  card_sets,
  archetype,
  banlist_info,
  typeline,
  atk,
  def,
  level,
  attribute,
  linkval,
  linkmarkers,
  scale,
}: Card) => {
  return (
    <div className="">
      <span>{name}</span>
    </div>
  );
};
