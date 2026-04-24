export interface CropPrice {
  id: string;
  name: string;
  emoji: string;
  mandi: string;
  region: string;
  price: number;
  change: number;
  unit: string;
  grade?: string;
  imageUrl: string;
  date: string;
}

export const CROP_PRICES: CropPrice[] = [
  {
    id: '1',
    name: 'Wheat',
    emoji: '🌾',
    mandi: 'Karnal',
    region: 'Haryana',
    price: 2450,
    change: 1.2,
    unit: 'quintal',
    grade: 'Sharbati Grade',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMk5fLRFBAvvMiN5hpuE5MsZjANcn1RP_QxeYxm2IZnimxE1mfnR3hKdJ3ihXKqKjp6m_PRAVO3XedDni01LOQguHpsnY96jX0h0IJsPzCEz_SO3trOpOlJbew3WYqyciadv6IsVRxPJBtKo4yNXUmGgDciKuNenRi2l_bYNhBHdotNJkvBNWzExV7uyNjX4GMg9J5KokQQlF5rcf-1pRUP5xnMollL4NtzP6R-tCgaHjGqENf1hN1XiYpSmLpvGFy6Z04tUM0gh8',
    date: '2024-03-20'
  },
  {
    id: '2',
    name: 'Rice',
    emoji: '🍚',
    mandi: 'Ludhiana',
    region: 'Punjab',
    price: 4120,
    change: -0.5,
    unit: 'quintal',
    grade: 'Basmati (Long Grain)',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABx627afBXKCcrL5iBhneWcQn8jqOVk-bD5kBUzGTo4bWMTb0VOeejfZD5VolQQMSbRwMoV79d4OeFR0rNww-jQqNiHefcnQT1hchwh8O1eiWw6PpdtCHWkf3l1gHChH8BYav6Fpw6UAuHjFmjre3Ys6uWjUfQsOgnivO-Cu04NPliakJRW9fsVIIXcyv8AfXSzNn-eMcc4yLGk8sZsMykYVrYXEMdo3RP_G0i6viWUN_XGVmaPcnyKKbrctRPGwTELr2LTjlCiNc',
    date: '2024-03-21'
  },
  {
    id: '3',
    name: 'Tomato',
    emoji: '🍅',
    mandi: 'Nagpur',
    region: 'Maharashtra',
    price: 1850,
    change: 12.4,
    unit: 'crate',
    grade: 'Hybrid Round',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqeODWvQR0VX_wTtWjlU86q6ZGP1sJNYSFxwElu_p2za-LszfC-vylWJt1jmFTxfU6aIyRbosGEmMx1ylovEuC5YDG12Dyw2gPb1xjVGyHOF_h73NadM0qMrr1IANUThWV91KAUbWJ6cHccDUY8HrGY8Fz1xEdWuppq4RWnwRQG_2ZuRghoqTzkkideuatELcdOoPsi7K9ZrBkKufFZEo0hLAzZVaHGf0HlDTBKc6BVhgs2ks-DS_6Dme4xRwUp8Msw0KzlyXB9L4',
    date: '2024-03-22'
  }
];

export interface Scheme {
  id: string;
  name: string;
  tag: string;
  benefits: string;
  eligibility: string;
  imageUrl: string;
}

export interface FarmingTip {
  id: string;
  category: 'Soil' | 'Crops' | 'Pests' | 'General';
  titleEn: string;
  titleHi: string;
  descriptionEn: string;
  descriptionHi: string;
}

export const FARMING_TIPS: FarmingTip[] = [
  {
    id: '1',
    category: 'Soil',
    titleEn: 'Test Your Soil Regularly',
    titleHi: 'अपनी मिट्टी का नियमित परीक्षण करें',
    descriptionEn: 'Testing before planting helps you know the exact nutrient requirements for your crop.',
    descriptionHi: 'रोपण से पहले परीक्षण करने से आपको अपनी फसल के लिए सटीक पोषक तत्वों की आवश्यकताओं को जानने में मदद मिलती है।'
  },
  {
    id: '2',
    category: 'Crops',
    titleEn: 'Crop Rotation Benefits',
    titleHi: 'फसल चक्र के लाभ',
    descriptionEn: 'Rotate dissimilar crops to break pest life cycles and maintain soil productivity.',
    descriptionHi: 'कीटों के जीवन चक्र को तोड़ने और मिट्टी की उत्पादकता बनाए रखने के लिए अलग-अलग फसलों का चक्र अपनाएं।'
  },
  {
    id: '3',
    category: 'Pests',
    titleEn: 'Organic Pest Control',
    titleHi: 'जैविक कीट नियंत्रण',
    descriptionEn: 'Use Neem oil spray as a natural alternative to harsh chemical pesticides for many insects.',
    descriptionHi: 'कई कीटों के लिए कठोर रासायनिक कीटनाशकों के प्राकृतिक विकल्प के रूप में नीम के तेल के स्प्रे का उपयोग करें।'
  },
  {
    id: '4',
    category: 'Soil',
    titleEn: 'Mulching Techniques',
    titleHi: 'मल्चिंग तकनीक',
    descriptionEn: 'Apply organic mulch to retain soil moisture and suppress weed growth during peak summer.',
    descriptionHi: 'मिट्टी की नमी बनाए रखने और गर्मियों के दौरान खरपतवार के विकास को रोकने के लिए जैविक मल्च का प्रयोग करें।'
  },
  {
    id: '5',
    category: 'Crops',
    titleEn: 'Optimized Irrigation',
    titleHi: 'अनुकूलित सिंचाई',
    descriptionEn: 'Early morning irrigation reduces evaporation loss and fungal growth on plant leaves.',
    descriptionHi: 'सुबह जल्दी सिंचाई करने से वाष्पीकरण का नुकसान कम होता है और पौधों की पत्तियों पर कवक के विकास में कमी आती है।'
  }
];

export const SCHEMES: Scheme[] = [
  {
    id: '1',
    name: 'Pradhan Mantri Krishi Sinchayee Yojana',
    tag: 'ACTIVE',
    benefits: 'Up to 75% subsidy on micro-irrigation systems like drip and sprinkler sets.',
    eligibility: 'Small and marginal farmers with valid land ownership documents.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRQ7t1M3aRYT5VRbHIblciAcPoeAv2t4A_Grej7KmlI_b5hhKy-d-agXqMt6FV_ISY4mMkjhMon1RXAFKD-mvVhawItVC--nssLQ85yEVi9Hc5G1HuhG1mNDf4AJj2axAq0zRpb_-to4CoMNhNtzIPjePme71fUJqFtJIg7aUaTITIUAEhR4rvs6X6-z4b3IQsjIDP_gkh5hHzeXiW8uU6ZsetOa-Mm9S71eWIQnQn85D4Vx-nsJjXnpXiNzrPOnSePblBeJYWXrM'
  },
  {
    id: '2',
    name: 'PM-Kisan Samman Nidhi',
    tag: 'ACTIVE',
    benefits: 'Direct income support of ₹6,000 per year in three equal installments.',
    eligibility: 'All landholding farmer families across the country.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDbczxDczEBSOnGbE_pV-jr35kB0azFY9FWJLJuMpZ_MCOp1CtiQkaK_RjgjeFxM_pfBbZqvDQmtwIGFGsGsC9HULQAcb7_1JKurVFGWHInFacsWG5uIKXMYNGcGYGFHdT6yZ0O-FJjFiAzTe5DJgWFTs6Hm0QzsEFBZaFWpEGzsqc6jTm-nVJAySt2RDLOkBx-O7Xziztn68i6Sn-t0bPfhkNa7e8xWdvfrGZhHMkzcqo7w1sqwesAnib00ktuaMP1S857JE39808'
  }
];
