'use client';
import AdminShell from '@/components/admin/AdminShell';
import { Button, Input, Card } from '@/components/ui/atoms';
import { Building2, User, Truck, Receipt, Share2, KeyRound } from 'lucide-react';

function Section({ icon: Icon, title, description, children }) {
  return (
    <Card className="p-6">
      <div className="flex items-start gap-3 mb-5">
        <div className="h-10 w-10 rounded-xl bg-slate-900 text-white flex items-center justify-center"><Icon className="h-5 w-5" /></div>
        <div><h3 className="font-bold">{title}</h3><p className="text-xs text-slate-500">{description}</p></div>
      </div>
      <div className="space-y-3">{children}</div>
    </Card>
  );
}

export default function AdminSettingsPage() {
  return (
    <AdminShell title="Settings" subtitle="Configure your store">
      <div className="grid lg:grid-cols-2 gap-4">
        <Section icon={Building2} title="Business Information" description="Company details shown to customers">
          <Input placeholder="Business Name" defaultValue="VoltMart Electronics Pvt Ltd" />
          <Input placeholder="Support Email" defaultValue="support@voltmart.in" />
          <Input placeholder="Phone" defaultValue="+91 98765 43210" />
          <textarea rows={3} placeholder="Address" defaultValue="221B Baker Street, Mumbai, 400001, India" className="w-full px-4 py-2 rounded-lg border border-slate-200 text-sm" />
          <Button variant="primary">Save Changes</Button>
        </Section>

        <Section icon={User} title="Admin Profile" description="Update your account details">
          <div className="flex items-center gap-3"><img src="https://i.pravatar.cc/150?img=68" className="h-16 w-16 rounded-full" alt="admin" /><Button variant="outline">Change Photo</Button></div>
          <Input placeholder="Full Name" defaultValue="Admin User" />
          <Input placeholder="Email" defaultValue="admin@voltmart.in" />
          <Button variant="primary">Update Profile</Button>
        </Section>

        <Section icon={Truck} title="Delivery Charges" description="Configure shipping rates">
          <div className="grid grid-cols-2 gap-3"><Input placeholder="Free above (₹)" defaultValue="499" /><Input placeholder="Standard fee (₹)" defaultValue="99" /></div>
          <div className="grid grid-cols-2 gap-3"><Input placeholder="Express fee (₹)" defaultValue="149" /><Input placeholder="COD fee (₹)" defaultValue="49" /></div>
          <Button variant="primary">Save Rates</Button>
        </Section>

        <Section icon={Receipt} title="GST Information" description="Tax and legal details for invoices">
          <Input placeholder="GSTIN" defaultValue="27ABCDE1234F1Z5" />
          <Input placeholder="PAN" defaultValue="ABCDE1234F" />
          <div className="grid grid-cols-2 gap-3"><Input placeholder="GST Rate %" defaultValue="18" /><Input placeholder="CIN" defaultValue="U12345MH2020PTC098765" /></div>
          <Button variant="primary">Save</Button>
        </Section>

        <Section icon={Share2} title="Social Links" description="Manage your social presence">
          <Input placeholder="Facebook URL" defaultValue="https://facebook.com/voltmart" />
          <Input placeholder="Instagram URL" defaultValue="https://instagram.com/voltmart" />
          <Input placeholder="Twitter/X URL" defaultValue="https://x.com/voltmart" />
          <Input placeholder="YouTube URL" defaultValue="https://youtube.com/@voltmart" />
          <Button variant="primary">Save Links</Button>
        </Section>

        <Section icon={KeyRound} title="Change Password" description="Keep your account secure">
          <Input type="password" placeholder="Current Password" />
          <Input type="password" placeholder="New Password" />
          <Input type="password" placeholder="Confirm New Password" />
          <Button variant="danger">Update Password</Button>
        </Section>
      </div>
    </AdminShell>
  );
}
