const PacketStructure = () => {
  const sections = [
    { name: "Ethernet Header", size: "14 bytes", color: "bg-terminal-yellow", fields: ["Dest MAC", "Src MAC", "Type"] },
    { name: "IP Header", size: "20 bytes", color: "bg-terminal-green", fields: ["Version", "TTL", "Src IP", "Dest IP"] },
    { name: "TCP Header", size: "20 bytes", color: "bg-terminal-blue", fields: ["Src Port", "Dest Port", "Seq", "Flags"] },
    { name: "Payload", size: "Variable", color: "bg-terminal-purple", fields: ["Application Data"] },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1 rounded-lg overflow-hidden border border-border">
        {sections.map((section, index) => (
          <div
            key={section.name}
            className={`flex-1 min-w-[120px] p-3 ${section.color}/20 border-r last:border-r-0 border-border`}
          >
            <div className="text-xs font-mono text-muted-foreground mb-1">{section.size}</div>
            <div className="font-semibold text-sm text-foreground">{section.name}</div>
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {sections.map((section) => (
          <div key={section.name} className="space-y-2">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${section.color}`} />
              <span className="text-xs font-medium text-muted-foreground">{section.name}</span>
            </div>
            <div className="space-y-1">
              {section.fields.map((field) => (
                <div key={field} className="text-xs font-mono text-foreground/80 pl-4">
                  • {field}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PacketStructure;
