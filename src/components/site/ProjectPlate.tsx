type PlateKind = "coffee" | "server" | "tutor" | "platform";

type ProjectPlateProps = {
  index: string;
  title: string;
  plate: PlateKind;
  type: string;
};

const plateStyles: Record<PlateKind, string> = {
  coffee: "bg-olive text-paper",
  server: "bg-ink text-paper",
  tutor: "bg-flame text-ink",
  platform: "bg-paper-2 text-ink",
};

function PlateHeader({
  index,
  title,
  type,
}: Pick<ProjectPlateProps, "index" | "title" | "type">) {
  return (
    <g>
      <line x1="0" y1="30" x2="400" y2="30" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <text
        x="16"
        y="20"
        fill="currentColor"
        className="font-mono"
        fontSize="10"
        letterSpacing="1.6"
      >
        {index} / {title.toUpperCase()}
      </text>
      <text
        x="384"
        y="20"
        fill="currentColor"
        textAnchor="end"
        className="font-mono"
        fontSize="9"
        letterSpacing="1.2"
        opacity="0.6"
      >
        {type.toUpperCase()}
      </text>
    </g>
  );
}

function CoffeeScene() {
  return (
    <g>
      <g stroke="currentColor" fill="none" strokeWidth="1.6">
        <rect x="28" y="44" width="128" height="204" />
        <line x1="28" y1="82" x2="156" y2="82" opacity="0.5" />
        <rect x="40" y="96" width="13" height="13" />
        <rect x="40" y="124" width="13" height="13" />
        <rect x="40" y="152" width="13" height="13" />
        <line x1="40" y1="246" x2="144" y2="246" opacity="0.5" />
      </g>

      <g stroke="currentColor" strokeWidth="2" fill="none">
        <path d="M43 102 L47 106 L54 98" />
        <path d="M43 130 L47 134 L54 126" />
        <path d="M43 158 L47 162 L54 154" />
      </g>

      <g fill="currentColor" className="font-display">
        <text x="40" y="70" fontSize="17" letterSpacing="-0.6">
          SAFC
        </text>
      </g>
      <g fill="currentColor" className="font-mono" fontSize="9.5" letterSpacing="0.6">
        <text x="62" y="106">Recolección</text>
        <text x="62" y="134">Empleados</text>
        <text x="62" y="162">Pagos</text>
        <text x="40" y="222" fontSize="9" opacity="0.75">
          Operación diaria
        </text>
        <text x="40" y="236" fontSize="8.5" opacity="0.55">
          Kotlin · Room
        </text>
      </g>

      <g transform="rotate(-7 269 110)">
        <rect
          x="191"
          y="83"
          width="156"
          height="54"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <text
          x="269"
          y="106"
          fill="currentColor"
          textAnchor="middle"
          className="font-mono"
          fontSize="11"
          letterSpacing="1.6"
        >
          OPERACIÓN DIARIA
        </text>
        <text
          x="269"
          y="124"
          fill="currentColor"
          textAnchor="middle"
          className="font-mono"
          fontSize="8.5"
          letterSpacing="1.4"
          opacity="0.7"
        >
          GESTIÓN DE FINCA
        </text>
      </g>

      <g className="text-flame">
        <g stroke="currentColor" strokeWidth="2.2" fill="none">
          <path d="M215 246 C 250 244, 286 226, 306 200" />
          <path d="M215 246 C 232 218, 252 200, 274 190" />
          <path d="M215 246 C 244 246, 274 246, 300 240" />
        </g>
        <g fill="currentColor" stroke="none">
          <circle cx="306" cy="200" r="9" />
          <circle cx="274" cy="190" r="9" />
          <circle cx="300" cy="240" r="9" />
          <circle cx="255" cy="213" r="9" />
        </g>
      </g>

      <g fill="currentColor" className="font-mono" fontSize="9" letterSpacing="0.8">
        <text x="196" y="158" opacity="0.75">
          LA FINCA EN ORDEN
        </text>
        <text x="196" y="170" opacity="0.75">
          EN EL TELÉFONO
        </text>
        <text x="196" y="266" fontSize="8.5" opacity="0.55">
          Zetaquira, Boyacá
        </text>
      </g>
    </g>
  );
}

function ServerScene() {
  const units = [
    { y: 48, label: "web" },
    { y: 98, label: "db" },
    { y: 148, label: "backup" },
  ];

  return (
    <g>
      <g stroke="currentColor" fill="none" strokeWidth="1.6">
        <rect x="24" y="44" width="248" height="200" />
        <line x1="24" y1="70" x2="272" y2="70" opacity="0.5" />
      </g>
      <g fill="currentColor">
        <rect x="36" y="53" width="7" height="7" opacity="0.8" />
        <rect x="47" y="53" width="7" height="7" opacity="0.8" />
        <rect x="58" y="53" width="7" height="7" opacity="0.8" />
      </g>
      <text x="76" y="62" fill="currentColor" className="font-mono" fontSize="9" letterSpacing="1">
        sieps@ubuntu
      </text>

      <g fill="currentColor" className="font-mono" fontSize="9.5" letterSpacing="0.2">
        <text x="36" y="92" opacity="0.65">
          $ systemctl status sieps
        </text>
        <text x="36" y="108" className="text-flame" fill="currentColor">
          ● active (running)
        </text>
        <text x="36" y="132" opacity="0.65">
          $ sudo ufw status
        </text>
        <text x="36" y="148">Status: active</text>
        <text x="36" y="172" opacity="0.65">
          $ pg_dump sieps &gt; backup.sql
        </text>
        <text x="36" y="188" opacity="0.65">
          $ ls backups/
        </text>
        <text x="36" y="204" opacity="0.55" fontSize="9">
          diario.sql  semanal.sql
        </text>
      </g>
      <rect x="36" y="218" width="8" height="12" fill="currentColor" className="text-flame" />

      <g stroke="currentColor" fill="none" strokeWidth="1.6">
        {units.map((unit) => (
          <rect key={unit.label} x="292" y={unit.y} width="84" height="40" />
        ))}
      </g>
      <g fill="currentColor" className="font-mono" fontSize="9" letterSpacing="1">
        {units.map((unit) => (
          <text key={unit.label} x="304" y={unit.y + 24}>
            {unit.label}
          </text>
        ))}
      </g>
      <g fill="currentColor" className="text-flame">
        {units.map((unit) => (
          <rect key={unit.label} x="356" y={unit.y + 12} width="7" height="7" />
        ))}
      </g>

      <g fill="currentColor" className="font-mono" fontSize="9" letterSpacing="0.8">
        <text x="24" y="264" opacity="0.7">
          Ubuntu Server · Nginx · PostgreSQL
        </text>
        <text x="384" y="264" textAnchor="end" opacity="0.5">
          SSH · UFW · F2B
        </text>
      </g>
    </g>
  );
}

function TutorScene() {
  return (
    <g>
      <rect x="24" y="42" width="234" height="212" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />

      <g fill="var(--ink)">
        <text x="38" y="68" className="font-display" fontSize="17" letterSpacing="-0.6">
          TutorJDC
        </text>
        <text
          x="38"
          y="83"
          className="font-mono"
          fontSize="8.5"
          letterSpacing="1.2"
          opacity="0.6"
        >
          REGISTRO DE ASESORÍA
        </text>
      </g>
      <line x1="38" y1="92" x2="244" y2="92" stroke="var(--ink)" strokeWidth="1" opacity="0.4" />

      <g fill="var(--ink)" className="font-mono" fontSize="9" letterSpacing="1.1" opacity="0.55">
        <text x="38" y="110">ESTUDIANTE</text>
        <text x="38" y="138">PROGRAMA</text>
        <text x="38" y="166">TEMA</text>
        <text x="38" y="206">FIRMA</text>
      </g>
      <g stroke="var(--ink)" strokeWidth="1" opacity="0.45">
        <line x1="38" y1="121" x2="244" y2="121" />
        <line x1="38" y1="149" x2="244" y2="149" />
        <line x1="38" y1="177" x2="244" y2="177" />
        <line x1="80" y1="215" x2="244" y2="215" />
      </g>

      <path
        d="M84 208 C 96 196, 106 214, 118 204 S 138 192, 148 206 S 168 214, 178 200 S 196 196, 208 206 S 226 198, 238 204"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <g stroke="var(--ink)" fill="none" strokeWidth="1.6">
        <rect x="300" y="44" width="72" height="108" />
        <line x1="300" y1="58" x2="372" y2="58" opacity="0.5" />
      </g>
      <path
        d="M318 100 L330 112 L356 82"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="3"
        strokeLinecap="square"
      />

      <g transform="rotate(-12 315 202)">
        <circle cx="315" cy="202" r="40" fill="none" stroke="var(--ink)" strokeWidth="2" />
        <text
          x="315"
          y="198"
          fill="var(--ink)"
          textAnchor="middle"
          className="font-mono"
          fontSize="9"
          letterSpacing="1.4"
        >
          TUTORÍA
        </text>
        <text
          x="315"
          y="211"
          fill="var(--ink)"
          textAnchor="middle"
          className="font-mono"
          fontSize="9"
          letterSpacing="1.4"
        >
          REGISTRADA
        </text>
      </g>

      <g fill="var(--ink)" className="font-mono" fontSize="9" letterSpacing="0.8">
        <text x="384" y="264" textAnchor="end" opacity="0.65">
          API REST · PHP · MySQL
        </text>
      </g>
    </g>
  );
}

function PlatformScene() {
  const columns = [
    { x: 22, title: "NUEVO" },
    { x: 148, title: "EN CURSO" },
    { x: 274, title: "CERRADO" },
  ];

  return (
    <g>
      <g fill="currentColor">
        <text x="24" y="64" className="font-display" fontSize="16" letterSpacing="-0.5">
          Solicitudes
        </text>
        <text
          x="24"
          y="78"
          className="font-mono"
          fontSize="9"
          letterSpacing="1.1"
          opacity="0.55"
        >
          SOPORTE INTERNO
        </text>
        <text
          x="384"
          y="64"
          textAnchor="end"
          className="font-mono"
          fontSize="9"
          letterSpacing="1.1"
          opacity="0.55"
        >
          SPRING BOOT
        </text>
      </g>

      {columns.map((column) => (
        <g key={column.title}>
          <rect
            x={column.x}
            y="92"
            width="118"
            height="154"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            opacity="0.45"
          />
          <text
            x={column.x + 10}
            y="110"
            fill="currentColor"
            className="font-mono"
            fontSize="9"
            letterSpacing="1.2"
            opacity="0.55"
          >
            {column.title}
          </text>
        </g>
      ))}

      <g stroke="currentColor" strokeWidth="1.2" opacity="0.5">
        <rect x="30" y="120" width="102" height="36" fill="none" />
        <rect x="30" y="164" width="102" height="36" fill="none" />
        <rect x="156" y="120" width="102" height="36" fill="none" />
        <rect x="282" y="120" width="102" height="36" fill="none" />
      </g>

      <g fill="currentColor" className="text-flame">
        <rect x="30" y="120" width="4" height="36" />
        <rect x="156" y="120" width="4" height="36" opacity="0.65" />
      </g>
      <g fill="currentColor" stroke="none">
        <rect x="30" y="164" width="4" height="36" opacity="0.45" />
        <rect x="282" y="120" width="4" height="36" opacity="0.35" />
      </g>

      <g fill="currentColor" className="font-mono" fontSize="9" letterSpacing="0.4">
        <text x="42" y="136">Prioridad alta</text>
        <text x="42" y="150" opacity="0.55" fontSize="8.5">
          Por asignar
        </text>
        <text x="42" y="180">Prioridad media</text>
        <text x="42" y="194" opacity="0.55" fontSize="8.5">
          Por revisar
        </text>
        <text x="168" y="136">Prioridad media</text>
        <text x="168" y="150" opacity="0.55" fontSize="8.5">
          En atención
        </text>
        <text x="294" y="136">Cerrada</text>
        <text x="294" y="150" opacity="0.55" fontSize="8.5">
          Con historial
        </text>
      </g>

      <path
        d="M306 178 L314 186 L328 168"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        opacity="0.5"
      />

      <g fill="currentColor" className="font-mono" fontSize="9" letterSpacing="0.8">
        <text x="24" y="264" opacity="0.7">
          Roles · Auditoría · Reporte CSV
        </text>
        <text x="384" y="264" textAnchor="end" opacity="0.5">
          Java 17 · PostgreSQL
        </text>
      </g>
    </g>
  );
}

const scenes: Record<PlateKind, () => JSX.Element> = {
  coffee: CoffeeScene,
  server: ServerScene,
  tutor: TutorScene,
  platform: PlatformScene,
};

export default function ProjectPlate({
  index,
  title,
  plate,
  type,
}: ProjectPlateProps) {
  const Scene = scenes[plate];

  return (
    <div
      className={`relative aspect-[16/11] overflow-hidden border border-ink ${plateStyles[plate]}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 400 275"
        className="h-full w-full"
        role="presentation"
        focusable="false"
      >
        <PlateHeader index={index} title={title} type={type} />
        <Scene />
      </svg>
    </div>
  );
}
