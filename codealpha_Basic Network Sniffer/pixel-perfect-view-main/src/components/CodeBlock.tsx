interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}

const CodeBlock = ({ code, language = "python", title }: CodeBlockProps) => {
  return (
    <div className="rounded-lg overflow-hidden border border-border bg-code-bg">
      {title && (
        <div className="px-4 py-2 border-b border-border bg-muted/50 flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-terminal-red/80" />
            <span className="w-3 h-3 rounded-full bg-terminal-yellow/80" />
            <span className="w-3 h-3 rounded-full bg-terminal-green/80" />
          </div>
          <span className="text-sm text-muted-foreground font-mono ml-2">{title}</span>
        </div>
      )}
      <pre className="p-4 overflow-x-auto">
        <code className="text-sm font-mono text-foreground/90 leading-relaxed">
          {code}
        </code>
      </pre>
    </div>
  );
};

export default CodeBlock;
