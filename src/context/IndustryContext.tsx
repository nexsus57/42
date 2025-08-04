import { createContext, useContext, ReactNode, FC, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { IndustryDetail } from '../types';

const INITIAL_INDUSTRIES_DETAILED: IndustryDetail[] = [
    {
        id: 'packaging-industry',
        name: 'Packaging Industry',
        description: 'Our tapes provide secure sealing, bundling, and protection for all types of packaging. From standard carton sealing to tamper-evident solutions, we ensure your products arrive safely.',
        products: ['bopp-tape', 'filament-tapes', 'water-activated-kraft-paper-tape', 'tamper-proof-security-packing-tape', 'floor-marking-tape'],
        seo: {
            title: "Packaging Tapes Manufacturer | Carton Sealing Solutions",
            description: "Tape India supplies a complete range of packaging tapes, including BOPP, filament, and water-activated tapes for secure carton sealing. B2B supplier."
        }
    },
    {
        id: 'hvac-industry',
        name: 'HVAC Industry',
        description: 'We offer a complete range of tapes for the HVAC industry, including foil tapes for duct sealing, insulation tapes for thermal control, and specialized sealing solutions to ensure system efficiency.',
        products: ['aluminium-foil-tape', 'aluminium-foil-scrim-kraft-tape-fsk', 'pvc-pipe-wrapping-tape', 'aluminium-butyl-tape', 'xlpe-foam-tapes'],
        seo: {
            title: "HVAC Tapes Supplier | Duct Sealing & Insulation Tapes",
            description: "Find high-performance HVAC tapes at Tape India. We supply aluminum foil, FSK, and duct tapes for sealing and insulation. Get a quote for your project."
        }
    },
    {
        id: 'print-labels-signage-industry',
        name: 'Print, Labels & Signage Industry',
        description: 'Our tapes are essential for the printing and signage industries, offering solutions for plate mounting, splicing, laminating, and permanent sign mounting with high-performance double-sided tapes.',
        products: ['lohmann-duploflex-tape', 'double-sided-cloth-tape', 'vhb-tape', 'ez-application-tape', 'lamination-tape'],
        seo: {
            title: "Tapes for Printing & Signage | Plate Mounting & Bonding",
            description: "Tape India offers a range of tapes for the print and signage industry, including plate mounting, double-sided, and application tapes. B2B solutions."
        }
    },
    {
        id: 'electronic-industry',
        name: 'Electronics Industry',
        description: 'Protect sensitive components with our range of high-performance tapes for the electronics industry. We provide solutions for EMI shielding, high-temperature masking, thermal management, and ESD protection.',
        products: ['kapton-tape', 'emi-shielding-tape', 'copper-foil-tape', 'conductive-grid-tape', 'double-sided-thermal-tape'],
        seo: {
            title: "Electronics Tapes | Kapton, ESD & Shielding Tapes | Tape India",
            description: "Source high-performance tapes for electronics manufacturing. We supply Kapton, ESD, thermal, and EMI shielding tapes. Contact Tape India for a quote."
        }
    },
    {
        id: 'reflective-safety-industry',
        name: 'Reflective & Safety Industry',
        description: 'We are a leading supplier of reflective and safety materials for apparel and equipment. Our range includes sew-on tapes, heat transfer films, and high-visibility fabrics to meet stringent safety standards.',
        products: ['pvc-reflective-tape', 'silver-tc-reflective-tape', 'heat-transfer-reflective-tape', 'flame-retardant-reflective-tape', 'hi-reflective-polyester-fabric'],
        seo: {
            title: "Reflective Tapes & Safety Fabrics Supplier | Tape India",
            description: "Tape India is a B2B supplier of reflective tapes and fabrics for the safety apparel industry. We offer sew-on, heat transfer, and FR options. Get a quote."
        }
    },
    {
        id: 'ptfe-teflon-industry',
        name: 'PTFE & Teflon Industry',
        description: 'Our PTFE and Teflon tapes provide superior non-stick, high-temperature, and low-friction surfaces for demanding industrial processes like heat sealing, mold release, and conveyor applications.',
        products: ['ptfe-silicone-adhesive-tape', 'ptfe-coated-fiberglass-fabric-non-adhesive', 'ptfe-coated-fiberglass-fabric-with-silicone-adhesive-liner'],
        seo: {
            title: "PTFE & Teflon Tape Manufacturer | High-Temp Non-Stick Tapes",
            description: "Buy high-temperature, non-stick PTFE and Teflon tapes from Tape India. Ideal for heat sealing, mold release, and industrial non-stick applications."
        }
    },
];

interface IndustryContextType {
  industries: IndustryDetail[];
  updateIndustry: (id: string, updatedIndustryData: IndustryDetail) => void;
}

const IndustryContext = createContext<IndustryContextType | undefined>(undefined);

interface IndustryProviderProps {
    children: ReactNode;
}

export const IndustryProvider: FC<IndustryProviderProps> = ({ children }) => {
  const [industries, setIndustries] = useLocalStorage<IndustryDetail[]>('tapeindia_industries_v1', INITIAL_INDUSTRIES_DETAILED);

  const updateIndustry = useCallback((id: string, updatedIndustryData: IndustryDetail) => {
    setIndustries(prev => prev.map(i => (i.id === id ? updatedIndustryData : i)));
  }, [setIndustries]);

  const value = { industries, updateIndustry };

  return <IndustryContext.Provider value={value}>{children}</IndustryContext.Provider>;
};

export const useIndustry = (): IndustryContextType => {
  const context = useContext(IndustryContext);
  if (context === undefined) {
    throw new Error('useIndustry must be used within an IndustryProvider');
  }
  return context;
};
