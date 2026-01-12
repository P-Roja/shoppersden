import React from 'react';
import{render,screen,waitFor,within} from '@testing-library/react';
import FAQ from './FAQ.jsx';
import {describe,test,expect,beforeEach,afterEach,vi} from 'vitest';

const mockFAQData=Array.from({length:1}).map((_,i)=>({
  id:`faq-${i+1}`,
  question:`What are the payment modes available`,
  answer:`cash, cards`
}));

describe('FAQ Component',()=>{
  beforeEach(()=>{
    global.fetch=vi.fn().mockResolvedValue({
      json:vi.fn().mockResolvedValue({
        faqsList:mockFAQData,    
        totalItems:1,
        totalPages:1
      })
    });
  });

  
  afterEach(()=>{
    vi.restoreAllMocks();
  });

    test('calls api',async()=>{
        render(<FAQ apiUrl={import.meta.env.VITE_FAQ_API}/>);
        await waitFor(()=>{
          expect(global.fetch).toHaveBeenCalledWith(`${import.meta.env.VITE_FAQ_API}?page=1&limit=2`);    
        });
         expect(mockFAQData).toHaveLength(1);
            const headings=await screen.findAllByRole("heading", { level: 6 });
            expect(headings).toHaveLength(1);
            expect(screen.queryByText("What are the payment modes available")).toBeInTheDocument();
            expect(screen.queryByText("What is the return policy?")).not.toBeInTheDocument();

      });  


           
});
