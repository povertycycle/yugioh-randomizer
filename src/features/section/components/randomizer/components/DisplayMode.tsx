import { Section } from "@/interfaces/interfaces";
import { Wrapper } from "./Wrapper";

export const DisplayMode = ({
  quantity,
  requirements: { text, archetype, types, attribute, typeLines, level, scale, atk, def, priceRange, dateRange },
}: Section) => {
  return (
    <div className="w-full flex flex-col h-full p-base gap-touch">
      <Wrapper title="Quantity">
        <span className="px-touch">{quantity}</span>
      </Wrapper>
      {!!text && (
        <Wrapper title="Text">
          <span className="px-touch">{text}</span>
        </Wrapper>
      )}
      {!!types && (
        <Wrapper title="Types">
          <div className="flex gap-touch flex-wrap">
            {types.map((type) => (
              <span className="capitalize color-primary-container px-touch" key={type}>
                {type.replaceAll("_", " ")}
              </span>
            ))}
          </div>
        </Wrapper>
      )}
      {!!typeLines && (
        <Wrapper title="Type Lines">
          <div className="flex gap-touch flex-wrap">
            {typeLines.map((type) => (
              <span className="capitalize color-primary-container px-touch" key={type}>
                {type.replaceAll("_", " ")}
              </span>
            ))}
          </div>
        </Wrapper>
      )}
      {!!attribute && (
        <Wrapper title="Attribute">
          <span className="px-touch">{attribute}</span>
        </Wrapper>
      )}
      {!!level && (
        <Wrapper title="Level">
          <span className="px-touch capitalize">
            {level[1].replaceAll("-", " ")} [{level[0]}]
          </span>
        </Wrapper>
      )}
      {!!scale && (
        <Wrapper title="Scale">
          <span className="px-touch capitalize">
            {scale[1].replaceAll("-", " ")} [{scale[0]}]
          </span>
        </Wrapper>
      )}
      {!!atk && (
        <Wrapper title="Atk">
          <span className="px-touch capitalize">
            {atk[1].replaceAll("-", " ")} [{atk[0]}]
          </span>
        </Wrapper>
      )}
      {!!def && (
        <Wrapper title="Def">
          <span className="px-touch capitalize">
            {def[1].replaceAll("-", " ")} [{def[0]}]
          </span>
        </Wrapper>
      )}
      {!!priceRange && (
        <Wrapper title="Price Range">
          <span className="px-touch">
            ${priceRange[0]} ~ ${priceRange[1]}
          </span>
        </Wrapper>
      )}
      {!!dateRange && (
        <Wrapper title="Date Range">
          <span className="px-touch">
            {dateRange[0].toLocaleDateString()} ~ {dateRange[1].toLocaleDateString()}
          </span>
        </Wrapper>
      )}
      {!!archetype && (
        <Wrapper title="Archetype">
          <span className="px-touch">{archetype}</span>
        </Wrapper>
      )}
    </div>
  );
};
