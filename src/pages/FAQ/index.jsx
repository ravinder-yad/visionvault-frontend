import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import { IoChevronDown } from 'react-icons/io5';
import { faqs } from '../../data/faqs';

export default function FAQ() {
  return (
    <>
      <Helmet>
        <title>Frequently Asked Questions | VisionVault FAQ</title>
      </Helmet>

      <div className="font-sans max-w-3xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <span className="text-[10px] text-accent uppercase font-bold tracking-widest block mb-3">
            Got Questions?
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-black text-primary mb-4">
            FAQs
          </h1>
          <div className="h-0.5 w-10 bg-accent mx-auto mt-6" />
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <Accordion
              key={faq.id}
              elevation={0}
              square
              style={{
                border: '1px solid #ECECEC',
                borderRadius: '8px',
                marginBottom: '8px',
                backgroundColor: '#FFFFFF',
              }}
            >
              <AccordionSummary
                expandIcon={<IoChevronDown className="text-accent" />}
                aria-controls={`panel-content-${faq.id}`}
                id={`panel-header-${faq.id}`}
                style={{
                  padding: '12px 20px',
                }}
              >
                <h3 className="font-serif font-bold text-sm text-primary">
                  {faq.question}
                </h3>
              </AccordionSummary>
              <AccordionDetails
                style={{
                  padding: '0 20px 20px 20px',
                  borderTop: '1px solid #ECECEC',
                  paddingTop: '20px',
                }}
              >
                <p className="text-xs text-gray-500 leading-relaxed">
                  {faq.answer}
                </p>
              </AccordionDetails>
            </Accordion>
          ))}
        </div>
      </div>
    </>
  );
}
