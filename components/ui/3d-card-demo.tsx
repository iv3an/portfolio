"use client";
import { CardBody, CardContainer, CardItem } from "./3d-card";
import { Server, Network, Radio } from "lucide-react";
export function ProjectCard({ index: n }: { index: number }) {
  const Icon = [Radio, Network, Server, Radio][n];
  return (
    <CardContainer containerClassName="py-0" className="depth">
      <CardBody className="console">
        <CardItem translateZ={24}>
          <Icon size={19} />
          {["", "IAM / Access paths", "Proxmox VE", "HiveMind"][n]}
        </CardItem>
        <CardItem translateZ={48} className="display">
          {n === 1 ? (
            <svg viewBox="0 0 440 184">
              {[
                [45, 90],
                [156, 36],
                [156, 144],
                [290, 90],
                [397, 90],
              ].map(([x, y], i) => (
                <g key={i}>
                  <path
                    d={
                      [
                        "",
                        "M45 90L156 36",
                        "M45 90L156 144",
                        "M156 144L290 90 156 36",
                        "M290 90H397",
                      ][i]
                    }
                    stroke="#80d9ff"
                    strokeDasharray="6 4"
                    fill="none"
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r="14"
                    fill={i === 4 ? "#ffca71" : "#6acbff"}
                  />
                  <circle cx={x} cy={y} r="22" stroke="#b5ecff" fill="none" />
                  <text
                    x={x}
                    y={y + 36}
                    fill="white"
                    textAnchor="middle"
                    fontSize="11"
                  >
                    {
                      [
                        "Developer",
                        "Policy",
                        "Team role",
                        "AssumeRole",
                        "Admin",
                      ][i]
                    }
                  </text>
                </g>
              ))}
            </svg>
          ) : n === 2 ? (
            ["Docker", "Pi-hole", "WireGuard"].map((s, i) => (
              <div className="service" key={s}>
                <i />
                {s}
                <span style={{ backgroundPositionX: i * 17 }} />
                Online
              </div>
            ))
          ) : (
            <div className="signal">
              {Array.from({ length: 40 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    height: Math.round(15 + Math.sin(i * 0.39) ** 2 * 78) + "%",
                    animationDelay: -i * 70 + "ms",
                  }}
                />
              ))}
            </div>
          )}
        </CardItem>
        <CardItem translateZ={30}>
          {
            [
              "",
              "Role graph  /  Neo4j",
              "Home lab  /  Network services",
              "Streaming results  /  WebSocket",
            ][n]
          }
        </CardItem>
      </CardBody>
    </CardContainer>
  );
}
