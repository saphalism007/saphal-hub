// One icon set: Lucide (ISC licence). Only the icons imported here are bundled.
import {
  House, Library, Wrench, CalendarClock, Search, Landmark, BookOpenCheck, ChartLine, Scale, ClipboardCheck,
  Calculator, Gavel, Briefcase, Compass, BookMarked, Bookmark, BookmarkCheck, Settings, History, ChevronRight,
  ChevronLeft, X, Printer, Share2, Copy, StickyNote, Highlighter, AArrowUp, AArrowDown, Clock, ShieldCheck,
  RefreshCw, Download, Upload, Trash2, CalendarDays, ExternalLink, FileText, Info, ArrowLeftRight, Percent,
  Receipt, PiggyBank, Building2, TrendingUp, Layers, CircleCheck, ListChecks, Menu, Sun, Moon, Monitor,
  UserPlus, Plus, Pencil, Check, Users, ListTodo, CalendarPlus, Archive, Cloud, Bell, Merge, Handshake, Link, Globe, Phone, Mail, BriefcaseBusiness, Ship, NotebookPen, Folder, FolderPlus, FilePlus, BookOpen, ChevronDown, CornerUpLeft, GraduationCap, CodeXml, Coins, Banknote, MessageSquareText, Languages, Route, WholeWord, FileCheck, Lock, BookText, Activity, Hourglass, Table, Droplets, Sigma, FileSpreadsheet, LayoutGrid, HandCoins, ClipboardList, Gem, Ruler, ChevronUp, Presentation, FileType, Play, HardHat, Zap, Factory, Store, Stethoscope, BedDouble, Plane, Truck, Sprout, Pill, Fuel, ShoppingCart, Megaphone, Laptop, HandHeart, Pickaxe, ChartCandlestick, Send, Container, Warehouse, KeyRound, User,
} from 'lucide';

const ICONS = {
  House, Library, Wrench, CalendarClock, Search, Landmark, BookOpenCheck, ChartLine, Scale, ClipboardCheck,
  Calculator, Gavel, Briefcase, Compass, BookMarked, Bookmark, BookmarkCheck, Settings, History, ChevronRight,
  ChevronLeft, X, Printer, Share2, Copy, StickyNote, Highlighter, AArrowUp, AArrowDown, Clock, ShieldCheck,
  RefreshCw, Download, Upload, Trash2, CalendarDays, ExternalLink, FileText, Info, ArrowLeftRight, Percent,
  Receipt, PiggyBank, Building2, TrendingUp, Layers, CircleCheck, ListChecks, Menu, Sun, Moon, Monitor,
  UserPlus, Plus, Pencil, Check, Users, ListTodo, CalendarPlus, Archive, Cloud, Bell, Merge, Handshake, Link, Globe, Phone, Mail, BriefcaseBusiness, Ship, NotebookPen, Folder, FolderPlus, FilePlus, BookOpen, ChevronDown, CornerUpLeft, GraduationCap, CodeXml, Coins, Banknote, MessageSquareText, Languages, Route, WholeWord, FileCheck, Lock, BookText, Activity, Hourglass, Table, Droplets, Sigma, FileSpreadsheet, LayoutGrid, HandCoins, ClipboardList, Gem, Ruler, ChevronUp, Presentation, FileType, Play, HardHat, Zap, Factory, Store, Stethoscope, BedDouble, Plane, Truck, Sprout, Pill, Fuel, ShoppingCart, Megaphone, Laptop, HandHeart, Pickaxe, ChartCandlestick, Send, Container, Warehouse, KeyRound, User,
};

const cache = new Map();
export function icon(name, cls = 'i') {
  const key = name + '|' + cls;
  if (cache.has(key)) return cache.get(key);
  const node = ICONS[name];
  if (!node) return '';
  const inner = node.map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`).join('');
  const svg = `<svg class="${cls}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  cache.set(key, svg);
  return svg;
}
