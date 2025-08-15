import { useState } from 'react';
import { Link } from 'wouter';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const TekoLogo = () => (
    <div className="flex items-center space-x-1">
      <span className="text-2xl font-bold text-teko-blue">TEKO</span>
      <span className="text-2xl font-bold text-teko-orange">MSV</span>
    </div>
  );

  const PoliciesDropdown = () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="text-gray-600 hover:text-teko-blue transition-colors duration-200">
          Policies <ChevronDown className="ml-1 h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          General
        </DropdownMenuLabel>
        <DropdownMenuItem asChild>
          <Link href="/policies/terms-conditions" className="cursor-pointer">Terms & Conditions</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/policies/return-policy" className="cursor-pointer">Return Policy</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/policies/privacy-policy" className="cursor-pointer">Privacy Policy</Link>
        </DropdownMenuItem>
        
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          Services
        </DropdownMenuLabel>
        <DropdownMenuItem asChild>
          <Link href="/service-policies/delivery-policy" className="cursor-pointer">Delivery Policy</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/service-policies/rental-policy" className="cursor-pointer">Rental Policy</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/service-policies/storage-policy" className="cursor-pointer">Storage Policy</Link>
        </DropdownMenuItem>
        
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          Content
        </DropdownMenuLabel>
        <DropdownMenuItem asChild>
          <Link href="/content-policies/publishing-policy" className="cursor-pointer">Publishing Policy</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/content-policies/feedback-policy" className="cursor-pointer">Feedback Policy</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/content-policies/corrections-policy" className="cursor-pointer">Corrections Policy</Link>
        </DropdownMenuItem>
        
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          Work
        </DropdownMenuLabel>
        <DropdownMenuItem asChild>
          <Link href="/work-policies/diversity-policy" className="cursor-pointer">Diversity Policy</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/work-policies/ethics-policy" className="cursor-pointer">Ethics Policy</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/work-policies/staffing-report" className="cursor-pointer">Staffing Report</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
            <TekoLogo />
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-600 hover:text-teko-blue transition-colors duration-200">
              Home
            </Link>
            <PoliciesDropdown />
            <a href="#contact" className="text-gray-600 hover:text-teko-blue transition-colors duration-200">
              Contact
            </a>
          </div>
          
          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4 mt-6">
                <Link href="/" className="text-lg font-medium" onClick={() => setIsOpen(false)}>
                  Home
                </Link>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">General Policies</h3>
                  <div className="space-y-2 ml-4">
                    <Link href="/policies/terms-conditions" className="block text-gray-600" onClick={() => setIsOpen(false)}>
                      Terms & Conditions
                    </Link>
                    <Link href="/policies/return-policy" className="block text-gray-600" onClick={() => setIsOpen(false)}>
                      Return Policy
                    </Link>
                    <Link href="/policies/privacy-policy" className="block text-gray-600" onClick={() => setIsOpen(false)}>
                      Privacy Policy
                    </Link>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">Service Policies</h3>
                  <div className="space-y-2 ml-4">
                    <Link href="/service-policies/delivery-policy" className="block text-gray-600" onClick={() => setIsOpen(false)}>
                      Delivery Policy
                    </Link>
                    <Link href="/service-policies/rental-policy" className="block text-gray-600" onClick={() => setIsOpen(false)}>
                      Rental Policy
                    </Link>
                    <Link href="/service-policies/storage-policy" className="block text-gray-600" onClick={() => setIsOpen(false)}>
                      Storage Policy
                    </Link>
                  </div>
                </div>
                
                <a href="#contact" className="text-lg font-medium" onClick={() => setIsOpen(false)}>
                  Contact
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
