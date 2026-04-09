import { useState } from 'react';
import { User, Bell, Lock, CreditCard, Building, Mail, Save, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner';

export function Settings() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [weeklyReports, setWeeklyReports] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    toast.success('Settings saved successfully');
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-[1440px] mx-auto p-8 space-y-6">
      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="backdrop-blur-2xl bg-gradient-to-r from-white/70 via-white/60 to-white/50 border border-white/60 shadow-[0_4px_16px_rgba(0,104,177,0.12),inset_0_1px_1px_rgba(255,255,255,0.9)] p-1">
          <TabsTrigger value="profile" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#0068B1] data-[state=active]:to-[#54B8E8] data-[state=active]:text-white data-[state=active]:shadow-[0_4px_12px_rgba(0,104,177,0.3),inset_0_1px_1px_rgba(255,255,255,0.3)] data-[state=active]:border data-[state=active]:border-white/20 transition-all">
            <User className="w-4 h-4 mr-2" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#0068B1] data-[state=active]:to-[#54B8E8] data-[state=active]:text-white data-[state=active]:shadow-[0_4px_12px_rgba(0,104,177,0.3),inset_0_1px_1px_rgba(255,255,255,0.3)] data-[state=active]:border data-[state=active]:border-white/20 transition-all">
            <Bell className="w-4 h-4 mr-2" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="security" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#0068B1] data-[state=active]:to-[#54B8E8] data-[state=active]:text-white data-[state=active]:shadow-[0_4px_12px_rgba(0,104,177,0.3),inset_0_1px_1px_rgba(255,255,255,0.3)] data-[state=active]:border data-[state=active]:border-white/20 transition-all">
            <Lock className="w-4 h-4 mr-2" />
            Security
          </TabsTrigger>
          <TabsTrigger value="billing" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#0068B1] data-[state=active]:to-[#54B8E8] data-[state=active]:text-white data-[state=active]:shadow-[0_4px_12px_rgba(0,104,177,0.3),inset_0_1px_1px_rgba(255,255,255,0.3)] data-[state=active]:border data-[state=active]:border-white/20 transition-all">
            <CreditCard className="w-4 h-4 mr-2" />
            Billing
          </TabsTrigger>
          <TabsTrigger value="organization" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#0068B1] data-[state=active]:to-[#54B8E8] data-[state=active]:text-white data-[state=active]:shadow-[0_4px_12px_rgba(0,104,177,0.3),inset_0_1px_1px_rgba(255,255,255,0.3)] data-[state=active]:border data-[state=active]:border-white/20 transition-all">
            <Building className="w-4 h-4 mr-2" />
            Organization
          </TabsTrigger>
        </TabsList>

        {/* Profile Settings */}
        <TabsContent value="profile" className="space-y-6">
          <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/70 via-white/50 to-white/30 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,104,177,0.15),inset_0_1px_1px_rgba(255,255,255,0.9)] p-8 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
            <div className="flex items-center gap-4 mb-8 relative z-10">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#0068B1] to-[#54B8E8] flex items-center justify-center text-white text-2xl font-bold shadow-[0_4px_16px_rgba(0,104,177,0.4),inset_0_2px_2px_rgba(255,255,255,0.3)] border border-white/20">
                JD
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[#000000] drop-shadow-sm">John Doe</h3>
                <p className="text-sm text-[#0068B1]/70 font-medium">john.doe@company.com</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
              <div className="space-y-2">
                <Label className="text-[#000000] font-medium drop-shadow-sm">First Name</Label>
                <Input
                  defaultValue="John"
                  className="h-11 backdrop-blur-xl bg-white/80 border-white/60 rounded-lg shadow-[0_2px_8px_rgba(0,104,177,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)] focus:shadow-[0_4px_12px_rgba(0,104,177,0.15)] transition-all"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[#000000] font-medium drop-shadow-sm">Last Name</Label>
                <Input
                  defaultValue="Doe"
                  className="h-11 backdrop-blur-xl bg-white/80 border-white/60 rounded-lg shadow-[0_2px_8px_rgba(0,104,177,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)] focus:shadow-[0_4px_12px_rgba(0,104,177,0.15)] transition-all"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label className="text-[#000000] font-medium drop-shadow-sm">Email Address</Label>
                <Input
                  type="email"
                  defaultValue="john.doe@company.com"
                  className="h-11 backdrop-blur-xl bg-white/80 border-white/60 rounded-lg shadow-[0_2px_8px_rgba(0,104,177,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)] focus:shadow-[0_4px_12px_rgba(0,104,177,0.15)] transition-all"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label className="text-[#000000] font-medium drop-shadow-sm">Job Title</Label>
                <Input
                  defaultValue="System Administrator"
                  className="h-11 backdrop-blur-xl bg-white/80 border-white/60 rounded-lg shadow-[0_2px_8px_rgba(0,104,177,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)] focus:shadow-[0_4px_12px_rgba(0,104,177,0.15)] transition-all"
                />
              </div>
            </div>

            <div className="flex justify-end mt-8 relative z-10">
              <Button
                onClick={handleSave}
                className="h-11 px-8 bg-gradient-to-r from-[#0068B1] to-[#54B8E8] hover:from-[#0068B1]/90 hover:to-[#54B8E8]/90 text-white shadow-[0_4px_16px_rgba(0,104,177,0.3),inset_0_1px_1px_rgba(255,255,255,0.3)] hover:shadow-[0_6px_24px_rgba(0,104,177,0.5)] border border-white/20 transition-all"
              >
                {saved ? (
                  <>
                    <Check className="w-5 h-5 mr-2 drop-shadow" />
                    Saved
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5 mr-2 drop-shadow" />
                    Save Changes
                  </>
                )}
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* Notifications Settings */}
        <TabsContent value="notifications" className="space-y-6">
          <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/70 via-white/50 to-white/30 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,104,177,0.15),inset_0_1px_1px_rgba(255,255,255,0.9)] p-8 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
            <h3 className="text-xl font-semibold text-[#000000] mb-6 drop-shadow-sm relative z-10">Notification Preferences</h3>

            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between p-4 rounded-xl backdrop-blur-xl bg-white/60 border border-white/40 shadow-[0_2px_8px_rgba(0,104,177,0.08)] hover:shadow-[0_4px_12px_rgba(0,104,177,0.12)] transition-all">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#0068B1] mt-0.5 drop-shadow-sm" />
                  <div>
                    <p className="font-medium text-[#000000] drop-shadow-sm">Email Notifications</p>
                    <p className="text-sm text-[#0068B1]/70 font-medium">Receive email updates about your account</p>
                  </div>
                </div>
                <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl backdrop-blur-xl bg-white/60 border border-white/40 shadow-[0_2px_8px_rgba(0,104,177,0.08)] hover:shadow-[0_4px_12px_rgba(0,104,177,0.12)] transition-all">
                <div className="flex items-start gap-3">
                  <Bell className="w-5 h-5 text-[#0068B1] mt-0.5 drop-shadow-sm" />
                  <div>
                    <p className="font-medium text-[#000000] drop-shadow-sm">Push Notifications</p>
                    <p className="text-sm text-[#0068B1]/70 font-medium">Receive push notifications in your browser</p>
                  </div>
                </div>
                <Switch checked={pushNotifications} onCheckedChange={setPushNotifications} />
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl backdrop-blur-xl bg-white/60 border border-white/40 shadow-[0_2px_8px_rgba(0,104,177,0.08)] hover:shadow-[0_4px_12px_rgba(0,104,177,0.12)] transition-all">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#0068B1] mt-0.5 drop-shadow-sm" />
                  <div>
                    <p className="font-medium text-[#000000] drop-shadow-sm">Weekly Reports</p>
                    <p className="text-sm text-[#0068B1]/70 font-medium">Get weekly activity summaries via email</p>
                  </div>
                </div>
                <Switch checked={weeklyReports} onCheckedChange={setWeeklyReports} />
              </div>
            </div>

            <div className="flex justify-end mt-8 relative z-10">
              <Button
                onClick={handleSave}
                className="h-11 px-8 bg-gradient-to-r from-[#0068B1] to-[#54B8E8] hover:from-[#0068B1]/90 hover:to-[#54B8E8]/90 text-white shadow-[0_4px_16px_rgba(0,104,177,0.3),inset_0_1px_1px_rgba(255,255,255,0.3)] hover:shadow-[0_6px_24px_rgba(0,104,177,0.5)] border border-white/20 transition-all"
              >
                <Save className="w-5 h-5 mr-2 drop-shadow" />
                Save Preferences
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security" className="space-y-6">
          <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/70 via-white/50 to-white/30 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,104,177,0.15),inset_0_1px_1px_rgba(255,255,255,0.9)] p-8 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
            <h3 className="text-xl font-semibold text-[#000000] mb-6 drop-shadow-sm relative z-10">Security Settings</h3>

            <div className="space-y-6 relative z-10">
              <div className="p-6 rounded-xl backdrop-blur-xl bg-gradient-to-br from-[#0068B1]/10 to-[#54B8E8]/10 border border-white/60 shadow-[0_4px_16px_rgba(0,104,177,0.1),inset_0_1px_1px_rgba(255,255,255,0.8)] hover:shadow-[0_6px_20px_rgba(0,104,177,0.2)] transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="font-medium text-[#000000] drop-shadow-sm">Two-Factor Authentication</p>
                    <p className="text-sm text-[#0068B1]/70 font-medium">Add an extra layer of security to your account</p>
                  </div>
                  <Switch checked={twoFactorEnabled} onCheckedChange={setTwoFactorEnabled} />
                </div>
                {twoFactorEnabled && (
                  <div className="mt-4 p-4 backdrop-blur-sm bg-[#43b02a]/10 border border-[#43b02a]/30 rounded-lg shadow-inner">
                    <p className="text-sm text-[#43b02a] font-medium drop-shadow-sm">✓ Two-factor authentication is enabled</p>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-[#000000] drop-shadow-sm">Change Password</h4>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-[#000000] font-medium drop-shadow-sm">Current Password</Label>
                    <Input
                      type="password"
                      placeholder="Enter current password"
                      className="h-11 backdrop-blur-xl bg-white/80 border-white/60 rounded-lg shadow-[0_2px_8px_rgba(0,104,177,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)] focus:shadow-[0_4px_12px_rgba(0,104,177,0.15)] transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[#000000] font-medium drop-shadow-sm">New Password</Label>
                    <Input
                      type="password"
                      placeholder="Enter new password"
                      className="h-11 backdrop-blur-xl bg-white/80 border-white/60 rounded-lg shadow-[0_2px_8px_rgba(0,104,177,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)] focus:shadow-[0_4px_12px_rgba(0,104,177,0.15)] transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[#000000] font-medium drop-shadow-sm">Confirm New Password</Label>
                    <Input
                      type="password"
                      placeholder="Confirm new password"
                      className="h-11 backdrop-blur-xl bg-white/80 border-white/60 rounded-lg shadow-[0_2px_8px_rgba(0,104,177,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)] focus:shadow-[0_4px_12px_rgba(0,104,177,0.15)] transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end mt-8 relative z-10">
              <Button
                onClick={handleSave}
                className="h-11 px-8 bg-gradient-to-r from-[#0068B1] to-[#54B8E8] hover:from-[#0068B1]/90 hover:to-[#54B8E8]/90 text-white shadow-[0_4px_16px_rgba(0,104,177,0.3),inset_0_1px_1px_rgba(255,255,255,0.3)] hover:shadow-[0_6px_24px_rgba(0,104,177,0.5)] border border-white/20 transition-all"
              >
                <Lock className="w-5 h-5 mr-2 drop-shadow" />
                Update Security
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* Billing Settings */}
        <TabsContent value="billing" className="space-y-6">
          <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/70 via-white/50 to-white/30 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,104,177,0.15),inset_0_1px_1px_rgba(255,255,255,0.9)] p-8 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
            <h3 className="text-xl font-semibold text-[#000000] mb-6 drop-shadow-sm relative z-10">Billing & Subscription</h3>

            <div className="space-y-6 relative z-10">
              <div className="p-6 rounded-xl backdrop-blur-xl bg-gradient-to-br from-[#43b02a]/15 to-[#43b02a]/5 border border-white/60 shadow-[0_4px_16px_rgba(67,176,42,0.12),inset_0_1px_1px_rgba(255,255,255,0.9)] hover:shadow-[0_6px_20px_rgba(67,176,42,0.2)] transition-all">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold text-[#000000] text-lg mb-2 drop-shadow-sm">Enterprise Plan</h4>
                    <p className="text-sm text-[#0068B1]/70 mb-4 font-medium">Your current subscription plan</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-[#000000] drop-shadow-sm">$299</span>
                      <span className="text-sm text-[#0068B1]/70 font-medium">/month</span>
                    </div>
                  </div>
                  <div className="px-4 py-2 rounded-full backdrop-blur-sm bg-[#43b02a]/10 text-[#43b02a] text-sm font-medium border border-[#43b02a]/30 shadow-sm">
                    Active
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl backdrop-blur-xl bg-white/60 border border-white/40 shadow-[0_2px_8px_rgba(0,104,177,0.08)] hover:shadow-[0_4px_12px_rgba(0,104,177,0.12)] transition-all">
                  <p className="text-sm text-[#0068B1]/70 mb-1 font-medium">Next billing date</p>
                  <p className="text-lg font-semibold text-[#000000] drop-shadow-sm">May 1, 2026</p>
                </div>
                <div className="p-4 rounded-xl backdrop-blur-xl bg-white/60 border border-white/40 shadow-[0_2px_8px_rgba(0,104,177,0.08)] hover:shadow-[0_4px_12px_rgba(0,104,177,0.12)] transition-all">
                  <p className="text-sm text-[#0068B1]/70 mb-1 font-medium">Payment method</p>
                  <p className="text-lg font-semibold text-[#000000] drop-shadow-sm">•••• 4242</p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-8 relative z-10">
              <Button
                variant="outline"
                className="h-11 px-6 backdrop-blur-sm border-white/60 hover:bg-white/60 hover:shadow-lg transition-all font-medium"
              >
                Update Payment Method
              </Button>
              <Button
                variant="outline"
                className="h-11 px-6 backdrop-blur-sm border-white/60 hover:bg-white/60 hover:shadow-lg transition-all font-medium"
              >
                View Invoices
              </Button>
            </div>
          </div>
        </TabsContent>

        {/* Organization Settings */}
        <TabsContent value="organization" className="space-y-6">
          <div className="relative backdrop-blur-2xl bg-gradient-to-br from-white/70 via-white/50 to-white/30 rounded-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,104,177,0.15),inset_0_1px_1px_rgba(255,255,255,0.9)] p-8 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
            <h3 className="text-xl font-semibold text-[#000000] mb-6 drop-shadow-sm relative z-10">Organization Details</h3>

            <div className="space-y-6 relative z-10">
              <div className="space-y-2">
                <Label className="text-[#000000] font-medium drop-shadow-sm">Company Name</Label>
                <Input
                  defaultValue="RIB Software"
                  className="h-11 backdrop-blur-xl bg-white/80 border-white/60 rounded-lg shadow-[0_2px_8px_rgba(0,104,177,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)] focus:shadow-[0_4px_12px_rgba(0,104,177,0.15)] transition-all"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-[#000000] font-medium drop-shadow-sm">Industry</Label>
                  <Input
                    defaultValue="Technology"
                    className="h-11 backdrop-blur-xl bg-white/80 border-white/60 rounded-lg shadow-[0_2px_8px_rgba(0,104,177,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)] focus:shadow-[0_4px_12px_rgba(0,104,177,0.15)] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[#000000] font-medium drop-shadow-sm">Company Size</Label>
                  <Input
                    defaultValue="50-200 employees"
                    className="h-11 backdrop-blur-xl bg-white/80 border-white/60 rounded-lg shadow-[0_2px_8px_rgba(0,104,177,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)] focus:shadow-[0_4px_12px_rgba(0,104,177,0.15)] transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-[#000000] font-medium drop-shadow-sm">Website</Label>
                <Input
                  type="url"
                  defaultValue="https://ribsoftware.com"
                  className="h-11 backdrop-blur-xl bg-white/80 border-white/60 rounded-lg shadow-[0_2px_8px_rgba(0,104,177,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)] focus:shadow-[0_4px_12px_rgba(0,104,177,0.15)] transition-all"
                />
              </div>
            </div>

            <div className="flex justify-end mt-8 relative z-10">
              <Button
                onClick={handleSave}
                className="h-11 px-8 bg-gradient-to-r from-[#0068B1] to-[#54B8E8] hover:from-[#0068B1]/90 hover:to-[#54B8E8]/90 text-white shadow-[0_4px_16px_rgba(0,104,177,0.3),inset_0_1px_1px_rgba(255,255,255,0.3)] hover:shadow-[0_6px_24px_rgba(0,104,177,0.5)] border border-white/20 transition-all"
              >
                <Save className="w-5 h-5 mr-2 drop-shadow" />
                Save Organization
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
