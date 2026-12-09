// Icon names usable in the data files. To add one, import it from "lucide-react" and add it below.
import { Github, Linkedin, Mail, Download, FileText, ExternalLink, ArrowRight, Globe, Code } from "lucide-react";

export const icons = { github: Github, linkedin: Linkedin, mail: Mail, download: Download, docs: FileText, external: ExternalLink, arrow: ArrowRight, globe: Globe, code: Code };
export type IconName = keyof typeof icons;
