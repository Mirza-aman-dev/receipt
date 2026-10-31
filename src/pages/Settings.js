import React, { useState, useEffect } from 'react';
import { useReceipt } from '../context/ReceiptContext';
import { Card, CardHeader, CardContent } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Save } from 'lucide-react';

const Settings = () => {
  const { businessProfile, setBusinessProfile } = useReceipt();
  const [localProfile, setLocalProfile] = useState(businessProfile);

  // Sync local state if context updates (e.g. initial load)
  useEffect(() => {
    setLocalProfile(businessProfile);
  }, [businessProfile]);

  const handleChange = (field, value) => {
    setLocalProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    try {
      await setBusinessProfile(localProfile);
      alert('Business profile saved successfully!');
    } catch (e) {
      alert('Error saving profile');
    }
  };

  return (
    <div className="p-4 lg:p-8 max-w-3xl mx-auto space-y-6">
      <h1 className="text-[24px] font-semibold text-onSurface">Business Settings</h1>

      <Card>
        <CardHeader 
          title="Company Profile" 
          description="This information will appear on all your receipts."
        />
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input 
              label="Business Name" 
              value={localProfile.name || ''}
              onChange={(e) => handleChange('name', e.target.value)}
            />
            <Input 
              label="Industry / Subtitle" 
              value={localProfile.industry || ''}
              onChange={(e) => handleChange('industry', e.target.value)}
            />
            <Input 
              label="Phone Number" 
              value={localProfile.phone || ''}
              onChange={(e) => handleChange('phone', e.target.value)}
            />
            <Input 
              label="Email Address" 
              type="email"
              value={localProfile.email || ''}
              onChange={(e) => handleChange('email', e.target.value)}
            />
            <Input 
              label="Website" 
              value={localProfile.website || ''}
              onChange={(e) => handleChange('website', e.target.value)}
              className="md:col-span-2"
            />
            <Input 
              label="Business Address" 
              value={localProfile.address || ''}
              onChange={(e) => handleChange('address', e.target.value)}
              className="md:col-span-2"
            />
          </div>
          
          <div className="flex justify-end pt-4 border-t border-border mt-4">
            <Button variant="primary" icon={Save} onClick={handleSave}>Save Changes</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;
