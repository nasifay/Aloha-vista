import jsPDF from 'jspdf';

interface ApplicationData {
    fullName?: string;
    jobTitle?: string;
    companyName?: string;
    country?: string;
    businessEmail?: string;
    primaryPhone?: string;
    secondaryPhone?: string;
    nationality?: string;
    industry?: string;
    businessType?: string;
    yearsInBusiness?: string;
    companySize?: string;
    website?: string;
    businessRegistrationNumber?: string;
    interestAreas?: string[];
    eventPreferences?: string[];
    professionalBio?: string;
    lookingFor?: string;
    keyMarkets?: string;
}

export const generateApplicationPDF = (formData: ApplicationData, applicationId?: string) => {
    const doc = new jsPDF();
    
    // Define colors matching website theme
    const brandNavy = [25, 47, 89];  // brand-navy-900
    const brandOrange = [251, 146, 60]; // brand-orange-500
    const lightGray = [249, 250, 251];  // bg-gray-50
    const mediumGray = [107, 114, 128]; // text-gray-600
    
    let yPosition = 20;
    const lineHeight = 8;
    const pageHeight = doc.internal.pageSize.height;
    const pageWidth = doc.internal.pageSize.width;
    
    // Helper function to add text and check for page break
    const addText = (text: string, fontSize = 12, isBold = false, color = [0, 0, 0]) => {
        if (yPosition > pageHeight - 30) {
            doc.addPage();
            yPosition = 20;
        }
        
        doc.setTextColor(color[0], color[1], color[2]);
        doc.setFont('helvetica', isBold ? 'bold' : 'normal');
        doc.setFontSize(fontSize);
        doc.text(text, 20, yPosition);
        yPosition += lineHeight;
    };
    
    // Helper function to add colored background
    const addBackground = (x: number, y: number, width: number, height: number, color: number[]) => {
        doc.setFillColor(color[0], color[1], color[2]);
        doc.rect(x, y, width, height, 'F');
    };
    
    // Header background
    addBackground(0, 15, pageWidth, 40, brandNavy);
    
    // Header text
    addText('Investor Application Confirmation', 20, true, [255, 255, 255]);
    addText(`Application ID: #${applicationId || 'N/A'}`, 12, false, [255, 255, 255]);
    addText(`Submitted: ${new Date().toLocaleDateString()}`, 12, false, [255, 255, 255]);
    yPosition += 15;
    
    // Personal Information Section
    addBackground(0, yPosition - 5, pageWidth, 35, lightGray);
    addText('Personal Information', 16, true, brandNavy);
    yPosition += 12;
    
    addText(`Full Name: ${formData.fullName || 'N/A'}`, 12, false, mediumGray);
    addText(`Job Title: ${formData.jobTitle || 'N/A'}`, 12, false, mediumGray);
    addText(`Company Name: ${formData.companyName || 'N/A'}`, 12, false, mediumGray);
    addText(`Country of Residence: ${formData.country || 'N/A'}`, 12, false, mediumGray);
    yPosition += 20;
    
    // Contact Information Section
    addBackground(0, yPosition - 5, pageWidth, 35, lightGray);
    addText('Contact Information', 16, true, brandNavy);
    yPosition += 12;
    
    addText(`Business Email: ${formData.businessEmail || 'N/A'}`, 12, false, mediumGray);
    addText(`Primary Phone: ${formData.primaryPhone || 'N/A'}`, 12, false, mediumGray);
    addText(`Secondary Phone: ${formData.secondaryPhone || 'N/A'}`, 12, false, mediumGray);
    addText(`Nationality: ${formData.nationality || 'N/A'}`, 12, false, mediumGray);
    yPosition += 20;
    
    // Business Information Section
    addBackground(0, yPosition - 5, pageWidth, 35, lightGray);
    addText('Business Information', 16, true, brandNavy);
    yPosition += 12;
    
    addText(`Industry / Sector: ${formData.industry || 'N/A'}`, 12, false, mediumGray);
    addText(`Type of Business: ${formData.businessType || 'N/A'}`, 12, false, mediumGray);
    addText(`Years in Business: ${formData.yearsInBusiness || 'N/A'}`, 12, false, mediumGray);
    addText(`Company Size: ${formData.companySize || 'N/A'}`, 12, false, mediumGray);
    addText(`Website: ${formData.website || 'N/A'}`, 12, false, mediumGray);
    addText(`Business Registration: ${formData.businessRegistrationNumber || 'N/A'}`, 12, false, mediumGray);
    yPosition += 20;
    
    // Interest Areas Section
    if (formData.interestAreas && formData.interestAreas.length > 0) {
        addBackground(0, yPosition - 5, pageWidth, 35, lightGray);
        addText('Interest Areas', 16, true, brandNavy);
        yPosition += 12;
        
        const interestText = formData.interestAreas.join(', ');
        addText(interestText, 12, false, mediumGray);
        yPosition += 20;
    }
    
    // Event Preferences Section
    if (formData.eventPreferences && formData.eventPreferences.length > 0) {
        addBackground(0, yPosition - 5, pageWidth, 35, lightGray);
        addText('Event Preferences', 16, true, brandNavy);
        yPosition += 12;
        
        const preferenceText = formData.eventPreferences.join(', ');
        addText(preferenceText, 12, false, mediumGray);
        yPosition += 20;
    }
    
    // Additional Information Section
    addBackground(0, yPosition - 5, pageWidth, 35, lightGray);
    addText('Additional Information', 16, true, brandNavy);
    yPosition += 12;
    
    if (formData.professionalBio) {
        addText('Professional Bio:', 12, true, mediumGray);
        const bioLines = doc.splitTextToSize(formData.professionalBio, pageWidth - 40);
        bioLines.forEach((line: string) => {
            addText(line, 11, false, mediumGray);
        });
        yPosition += 15;
    }
    
    if (formData.lookingFor) {
        addText('Looking For:', 12, true, mediumGray);
        addText(formData.lookingFor, 12, false, mediumGray);
        yPosition += 15;
    }
    
    if (formData.keyMarkets) {
        addText('Key Markets:', 12, true, mediumGray);
        addText(formData.keyMarkets, 12, false, mediumGray);
        yPosition += 15;
    }
    
    // Footer Section
    addBackground(0, pageHeight - 50, pageWidth, 40, brandNavy);
    addText('Thank you for your interest in joining Aloha Vista Investors Network.', 11, false, [255, 255, 255]);
    addText('We will review your application and contact you within 3-5 business days.', 11, false, [255, 255, 255]);
    addText(`© ${new Date().getFullYear()} Aloha Vista. All rights reserved.`, 10, false, [255, 255, 255]);
    
    // Save and download
    const fileName = `Investor_Application_${formData.fullName || 'Confirmation'}_${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(fileName);
};
