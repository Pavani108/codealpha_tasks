import { Network, Layers, FileCode, Shield, Eye, Terminal, ArrowRight, Wifi, Globe, Server } from "lucide-react";
import CodeBlock from "@/components/CodeBlock";
import ConceptCard from "@/components/ConceptCard";
import ProtocolDiagram from "@/components/ProtocolDiagram";
import PacketStructure from "@/components/PacketStructure";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Index = () => {
  const snifferCode = `from scapy.all import sniff, IP, TCP

def packet_callback(packet):
    if IP in packet:
        ip_layer = packet[IP]
        print(f"Source: {ip_layer.src}")
        print(f"Destination: {ip_layer.dst}")
        
        if TCP in packet:
            tcp_layer = packet[TCP]
            print(f"Port: {tcp_layer.dport}")
            print("-" * 40)

# Capture 10 packets
sniff(prn=packet_callback, count=10)`;

  const socketCode = `import socket

# Create a raw socket
sock = socket.socket(
    socket.AF_INET,
    socket.SOCK_RAW,
    socket.IPPROTO_TCP
)

# Receive packets
while True:
    data, addr = sock.recvfrom(65535)
    print(f"From: {addr}")
    print(f"Data length: {len(data)} bytes")`;

  return (
    <div className="min-h-screen bg-background dark">
      {/* Hero Section */}
      <header className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" />
        
        <div className="container relative py-20 md:py-32">
          <div className="flex items-center gap-2 text-primary mb-6">
            <Terminal className="w-5 h-5" />
            <span className="font-mono text-sm">Network Traffic Analysis</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Understanding
            <span className="text-gradient block">Network Sniffers</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Learn how data flows through networks, understand packet structures, 
            and discover the tools used to capture and analyze network traffic.
          </p>
          
          <div className="flex flex-wrap gap-4 mt-10">
            <a href="#concepts" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity">
              Start Learning
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#code" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-medium hover:bg-muted transition-colors">
              <FileCode className="w-4 h-4" />
              View Code Examples
            </a>
          </div>
        </div>
      </header>

      {/* Key Concepts */}
      <section id="concepts" className="py-20 border-b border-border">
        <div className="container">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Network className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Key Concepts</h2>
          </div>
          <p className="text-muted-foreground mb-10 max-w-2xl">
            Before diving into network sniffing, let's understand the fundamental concepts 
            that make network communication possible.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <ConceptCard
              icon={<Wifi className="w-6 h-6" />}
              title="What is a Network Sniffer?"
              description="A network sniffer (or packet analyzer) is software or hardware that captures data packets flowing through a network. It allows you to inspect the raw data being transmitted."
              delay={0}
            />
            <ConceptCard
              icon={<Eye className="w-6 h-6" />}
              title="Promiscuous Mode"
              description="Network interfaces normally only accept packets addressed to them. Promiscuous mode allows the interface to capture ALL packets on the network segment."
              delay={100}
            />
            <ConceptCard
              icon={<Shield className="w-6 h-6" />}
              title="Ethical Considerations"
              description="Packet sniffing should only be performed on networks you own or have explicit permission to monitor. Unauthorized sniffing is illegal in most jurisdictions."
              delay={200}
            />
            <ConceptCard
              icon={<Globe className="w-6 h-6" />}
              title="Use Cases"
              description="Network troubleshooting, security analysis, protocol debugging, performance monitoring, and educational purposes are common legitimate uses."
              delay={300}
            />
          </div>
        </div>
      </section>

      {/* OSI Model */}
      <section className="py-20 border-b border-border bg-muted/30">
        <div className="container">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Layers className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Network Layers</h2>
          </div>
          <p className="text-muted-foreground mb-10 max-w-2xl">
            The OSI model describes how data moves through networks in layers. 
            Understanding this helps you interpret captured packets.
          </p>

          <div className="grid lg:grid-cols-2 gap-10">
            <ProtocolDiagram />
            
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">How Data Flows</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                When you send data, it travels down through each layer, with each adding its own header. 
                The receiving device processes these headers in reverse order, from physical up to application.
              </p>
              
              <div className="p-4 rounded-lg border border-primary/30 bg-primary/5">
                <div className="flex items-center gap-2 text-primary mb-2">
                  <Server className="w-4 h-4" />
                  <span className="font-mono text-sm">Encapsulation</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Each layer wraps the data from the layer above with its own header, 
                  creating a "packet within a packet" structure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packet Structure */}
      <section className="py-20 border-b border-border">
        <div className="container">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <FileCode className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Packet Anatomy</h2>
          </div>
          <p className="text-muted-foreground mb-10 max-w-2xl">
            A typical TCP/IP packet contains multiple headers, each carrying essential 
            routing and protocol information.
          </p>

          <PacketStructure />
        </div>
      </section>

      {/* Code Examples */}
      <section id="code" className="py-20 border-b border-border bg-muted/30">
        <div className="container">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Terminal className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Code Examples</h2>
          </div>
          <p className="text-muted-foreground mb-10 max-w-2xl">
            Python provides powerful libraries for network packet capture. 
            Here are examples using popular tools.
          </p>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-terminal-green" />
                Using Scapy
              </h3>
              <p className="text-sm text-muted-foreground">
                Scapy is a powerful packet manipulation library that makes it easy to capture, 
                dissect, and forge network packets.
              </p>
              <CodeBlock code={snifferCode} title="sniffer_scapy.py" />
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-terminal-blue" />
                Using Raw Sockets
              </h3>
              <p className="text-sm text-muted-foreground">
                Python's socket library can create raw sockets for low-level packet capture, 
                though it requires elevated privileges.
              </p>
              <CodeBlock code={socketCode} title="sniffer_socket.py" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 border-b border-border">
        <div className="container">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Common Questions</h2>
          </div>
          <p className="text-muted-foreground mb-10 max-w-2xl">
            Answers to frequently asked questions about network sniffing and packet analysis.
          </p>

          <div className="max-w-3xl">
            <Accordion type="single" collapsible className="space-y-3">
              <AccordionItem value="item-1" className="border border-border rounded-lg px-4 bg-card">
                <AccordionTrigger className="text-foreground hover:no-underline">
                  Can I sniff encrypted traffic (HTTPS)?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  You can capture encrypted packets, but you won't be able to read their contents 
                  without the encryption keys. You'll see the encrypted payload and metadata like 
                  IP addresses, but not the actual data.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border border-border rounded-lg px-4 bg-card">
                <AccordionTrigger className="text-foreground hover:no-underline">
                  What permissions are needed?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Raw socket access typically requires administrator/root privileges. On Linux, 
                  you can use <code className="font-mono text-primary">sudo</code> or set 
                  capabilities. On Windows, run as Administrator.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border border-border rounded-lg px-4 bg-card">
                <AccordionTrigger className="text-foreground hover:no-underline">
                  What are popular sniffing tools?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Wireshark is the most popular GUI-based analyzer. tcpdump is a command-line 
                  tool available on most Unix systems. For Python, Scapy and PyShark are excellent choices.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="border border-border rounded-lg px-4 bg-card">
                <AccordionTrigger className="text-foreground hover:no-underline">
                  How do I filter packets?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Most tools support BPF (Berkeley Packet Filter) syntax. For example, 
                  <code className="font-mono text-primary ml-1">tcp port 80</code> captures 
                  only HTTP traffic, and <code className="font-mono text-primary ml-1">host 192.168.1.1</code> 
                  captures traffic to/from that IP.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-border">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Terminal className="w-4 h-4" />
              <span className="font-mono text-sm">Network Traffic Analysis Guide</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Educational content for learning network fundamentals.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
