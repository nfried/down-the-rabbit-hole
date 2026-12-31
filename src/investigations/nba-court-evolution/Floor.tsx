import { useId } from "react";
import type { Court, Layer } from "./courts";
export function Floor({ court, visible }: { court: Court; visible: Layer[] }) {
  const id = useId();
  const { year: y } = court;
  const wood = "url(#" + id + "wood)";
  const early = y === 1988,
    retro = y === 1997,
    cats = y === 2007 || y === 2008,
    modern = y >= 2014;
  const ink = modern
    ? "#221952"
    : y === 2013
      ? "#08294f"
      : early
        ? "#007a83"
        : "#104572";
  const teal = "#00859b";
  const edge = cats ? wood : retro ? "#383078" : y === 2013 ? "#548dc4" : teal;
  const team = visible.includes("team");
  const floor = visible.includes("floor");
  const marks = court.marks.filter((m) => visible.includes(m.kind));
  const arc = "M0 30H142A237.5 237.5 0 0 1 142 470H0";
  return (
    <svg
      className="w-full"
      viewBox="-100 -50 1140 600"
      role="img"
      aria-label={
        court.season +
        " schematic. " +
        (floor ? "Court lines shown. " : "") +
        (team ? "Team design visible. " : "") +
        marks.map((m) => m.label).join(", ")
      }
    >
      <defs>
        <pattern
          id={id + "wood"}
          width="280"
          height="60"
          patternUnits="userSpaceOnUse"
        >
          <rect width="280" height="60" fill="#edcc9f" />
          <path
            fill="#f6dcb7"
            d="M0 0h280v9H0zM70 30h210v9H70zM0 50h152v9H0z"
          />
          <path
            fill="#b97636"
            opacity=".16"
            d="M0 10h70v10H0zM181 40h99v10h-99zM65 20h133v10H65z"
          />
          <path
            stroke="#a3652e"
            opacity=".28"
            d="M0 0H280M0 10H280M0 20H280M0 30H280M0 40H280M0 50H280M72 0v10M155 10v10M89 20v10M47 30v10M127 40v10M112 50v10"
          />
        </pattern>
        <pattern
          id={id + "cells"}
          width="80"
          height="46.2"
          patternUnits="userSpaceOnUse"
        >
          <path
            fill="#965519"
            d="M0 0L13 23L0 46H-1ZM27 0H53L66 23L53 46H27L14 23Z M80 0L67 23L80 46Z"
          />
          <path fill="white" d="M14 23L27 0H53L40 23ZM40 23H66L53 46Z" />
        </pattern>
        <linearGradient id={id + "paint"} x2="0" y2="1">
          <stop stopColor="#397694" />
          <stop offset="1" stopColor="#2d2370" />
        </linearGradient>
        <g id={id + "end"} strokeWidth="2.6" fill="none" stroke={ink}>
          {retro && team && <path d={arc} fill={"url(#" + id + "paint)"} />}
          {early && <path d="M0 50a200 200 0 0 1 0 400" stroke="white" />}
          <path d={arc} stroke={retro && team ? "white" : ink} />
          {cats ? (
            <path fill={ink} d="M0 170h190v20H0ZM0 310h190v20H0Z" />
          ) : (
            <rect
              y="170"
              width="190"
              height="160"
              fill={retro ? wood : y === 2020 || early ? teal : ink}
              stroke="white"
            />
          )}
          <path
            d="M190 190a60 60 0 0 1 0 120"
            fill={y === 2013 ? edge : "none"}
            stroke={retro && team ? "white" : ink}
          />
          <g stroke={cats ? ink : "white"}>
            <path strokeDasharray="11 9" d="M190 190a60 60 0 0 0 0 120" />
            {!early && <path d="M40 210h12.5a40 40 0 0 1 0 80H40" />}
            <path d="M40 220v60M70 161v9m30-9v9m30-9v9m30-9v9M70 330v9m30-9v9m30-9v9m30-9v9M280 0v30m0 440v30" />
            <circle cx="52.5" cy="250" r="7.5" stroke="#db632a" />
          </g>
          {retro && team && (
            <g stroke="#512d25">
              <circle cx="190" cy="250" r="60" fill="#ce5628" />
              <path d="M130 250H250M190 190V310M153 203Q210 250 153 297M227 203Q170 250 227 297" />
            </g>
          )}
        </g>
      </defs>
      {floor && (
        <>
          <rect x="-100" y="-50" width="1140" height="600" fill={edge} />
          <rect width="940" height="500" fill={wood} />
          {modern && team && (
            <rect
              width="940"
              height="500"
              opacity={y === 2014 ? 0.19 : 0.11}
              fill={"url(#" + id + "cells)"}
            />
          )}
          <use href={"#" + id + "end"} />
          <use href={"#" + id + "end"} transform="rotate(180 470 250)" />
          <g
            fill="none"
            stroke={cats || y === 2013 ? ink : "white"}
            strokeWidth="2.5"
          >
            <path d="M0 0H940V500H0ZM470 0V500" />
            <circle cx="470" cy="250" r="60" />
          </g>
        </>
      )}
      {team && (
        <g transform="translate(470 250)">
          {retro && (
            <path
              d="M-30 40C-190 109 -120 158 0 156S200 175 67 250H158C274 128 104 140 0 138S-132 95 -30 40"
              fill="#383078"
            />
          )}
          {early ? (
            <circle r="17" fill={ink} />
          ) : y === 2020 ? (
            <g fill={teal} stroke={ink} strokeWidth="7">
              <path d="M-110 -65L-23 -22L0 -33L23 -22L110 -65L77 -10L35 12L0 83L-35 12L-77 -10Z" />
              <path
                fill="white"
                stroke="none"
                d="M-90 -48L-24 -13L-41 -10Z M90 -48L24 -13L41 -10Z"
              />
            </g>
          ) : modern ? (
            <path
              d="M-116 -94L0 -18L116 -94L79 -15L55 2L68 38L14 59L0 103L-14 59L-68 38L-55 2L-79 -15Z"
              fill={teal}
              stroke={ink}
              strokeWidth="8"
            />
          ) : y === 2007 ? (
            <path
              d="M-95 -28H86L62 10L18 65L-39 14H-95Z"
              fill="#cf5826"
              stroke={ink}
              strokeWidth="7"
            />
          ) : (
            <circle
              r={retro ? 60 : 74}
              fill={retro ? "#312671" : ink}
              stroke={retro ? teal : "#dc6933"}
              strokeWidth="9"
            />
          )}
          <text
            textAnchor="middle"
            y={early ? 7 : 10}
            fontWeight="900"
            fontSize={early ? 20 : retro ? 36 : 27}
            fill="white"
          >
            {early
              ? "H"
              : retro
                ? "H"
                : y === 2020
                  ? "H"
                  : modern
                    ? "HORNETS"
                    : "BOBCATS"}
          </text>
        </g>
      )}
      {marks.map((m, i) => {
        const end = !!m.rotation && Math.abs(m.rotation) === 90;
        const venue = m.kind === "arena" && !end;
        const emblem = ["C", "H", "Buzz City"].includes(m.label);
        return (
          <g
            key={i}
            transform={`translate(${m.x} ${m.y}) rotate(${m.rotation ?? 0})`}
          >
            {emblem && (
              <path d="M0 -34L33 -18V18L0 34L-33 18V-18Z" fill={ink} />
            )}
            <text
              textAnchor="middle"
              fontWeight="800"
              fontSize={end ? 37 : venue ? 23 : emblem ? 17 : early ? 17 : 22}
              fill={
                !floor && !emblem
                  ? "#242424"
                  : emblem || (!cats && !early && !venue && floor)
                    ? "white"
                    : ink
              }
              y={
                venue
                  ? -1
                  : emblem && m.label === "Buzz City"
                    ? 0
                    : end
                      ? 12
                      : 7
              }
            >
              {venue ? (
                <>
                  {m.label.replace(/ (Arena|Center)$/, "")}
                  <tspan x="0" dy="22" fontSize="19" letterSpacing="4">
                    {y === 2020 ? "CENTER" : "ARENA"}
                  </tspan>
                </>
              ) : m.label === "Buzz City" ? (
                <>
                  BUZZ
                  <tspan x="0" dy="17">
                    CITY
                  </tspan>
                </>
              ) : (
                m.label
              )}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
