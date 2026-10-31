import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { db } from '../firebase';
import { collection, onSnapshot, addDoc, doc, setDoc, query, orderBy } from 'firebase/firestore';

const ReceiptContext = createContext();

export const useReceipt = () => useContext(ReceiptContext);

export const ReceiptProvider = ({ children }) => {
  const [businessProfile, setBusinessProfileState] = useState({
    name: 'Mirza Innovations',
    industry: 'Technology & Digital Solutions',
    phone: '+974 5555 1234',
    email: 'hello@mirzainnovations.com',
    website: 'mirzainnovations.com',
    address: 'Doha, Qatar',
  });

  const [receipts, setReceipts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Listen for Business Profile
    const profileRef = doc(db, 'settings', 'businessProfile');
    const unsubProfile = onSnapshot(profileRef, (docSnap) => {
      if (docSnap.exists()) {
        setBusinessProfileState(docSnap.data());
      }
    });

    // Listen for Receipts
    const q = query(collection(db, 'receipts'), orderBy('createdAt', 'desc'));
    const unsubReceipts = onSnapshot(q, (snapshot) => {
      const fetchedReceipts = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setReceipts(fetchedReceipts);
      setIsLoading(false);
    });

    return () => {
      unsubProfile();
      unsubReceipts();
    };
  }, []);

  const setBusinessProfile = async (newProfile) => {
    // Optimistic update
    const updated = typeof newProfile === 'function' ? newProfile(businessProfile) : newProfile;
    setBusinessProfileState(updated);
    // Save to Firestore
    try {
      await setDoc(doc(db, 'settings', 'businessProfile'), updated);
    } catch (error) {
      console.error("Error saving business profile:", error);
    }
  };

  // Default empty state for a new receipt
  const defaultDraft = {
    receiptNumber: `REC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
    date: new Date().toISOString(), // Use ISO string for easier Firestore serialization
    customer: {
      name: '',
      phone: '',
      email: '',
      address: '',
    },
    items: [],
    discountAmount: 0,
    paymentStatus: 'Pending',
    paymentMethod: 'Card',
    notes: 'Thank you for choosing Mirza Innovations.',
  };

  const [currentDraft, setCurrentDraft] = useState(defaultDraft);

  // Derived financial calculations
  const totals = useMemo(() => {
    const subtotal = currentDraft.items.reduce((sum, item) => sum + ((item.price || 0) * (item.qty || 1)) - (item.discount || 0), 0);
    const total = subtotal - (currentDraft.discountAmount || 0);
    
    return { subtotal, total, payable: total };
  }, [currentDraft.items, currentDraft.discountAmount]);

  const saveReceipt = async () => {
    const newReceipt = { 
      ...currentDraft, 
      ...totals,
      createdAt: new Date().toISOString()
    };
    
    try {
      await addDoc(collection(db, 'receipts'), newReceipt);
      setCurrentDraft({ 
        ...defaultDraft, 
        receiptNumber: `REC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        date: new Date().toISOString()
      });
    } catch (error) {
      console.error("Error adding receipt:", error);
      alert("Failed to save receipt. Please check console.");
    }
  };

  const value = {
    businessProfile,
    setBusinessProfile,
    receipts,
    isLoading,
    currentDraft,
    setCurrentDraft,
    totals,
    saveReceipt
  };

  return (
    <ReceiptContext.Provider value={value}>
      {children}
    </ReceiptContext.Provider>
  );
};
