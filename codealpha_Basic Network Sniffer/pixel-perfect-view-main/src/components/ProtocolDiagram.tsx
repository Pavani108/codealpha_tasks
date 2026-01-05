const ProtocolDiagram = () => {
  const layers = [
    { name: "Application", protocols: "HTTP, FTP, SMTP, DNS", color: "bg-terminal-purple" },
    { name: "Transport", protocols: "TCP, UDP", color: "bg-terminal-blue" },
    { name: "Network", protocols: "IP, ICMP", color: "bg-terminal-green" },
    { name: "Data Link", protocols: "Ethernet, Wi-Fi", color: "bg-terminal-yellow" },
    { name: "Physical", protocols: "Cables, Signals", color: "bg-terminal-red" },
  ];

  return (
    <div className="space-y-2">
      {layers.map((layer, index) => (
        <div
          key={layer.name}
          className="group relative overflow-hidden rounded-lg border border-border bg-card p-4 hover:border-primary/50 transition-all duration-300"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${layer.color}`} />
              <span className="font-semibold text-foreground">{layer.name} Layer</span>
            </div>
            <span className="text-sm text-muted-foreground font-mono">{layer.protocols}</span>
          </div>
          <div className={`absolute inset-y-0 left-0 w-1 ${layer.color} opacity-50 group-hover:opacity-100 transition-opacity`} />
        </div>
      ))}
    </div>
  );
};

export default ProtocolDiagram;
