import styles from "./card-details.module.css";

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
    <div className={styles.container}>
      <span>{name}</span>
    </div>
  );
};
