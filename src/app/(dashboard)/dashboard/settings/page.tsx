"use client";

import { useState } from "react";
import {
  User,
  Shield,
  Mail,
  Bell,
  Globe,
  Lock,
  Save,
  Loader2,
  Eye,
  EyeOff,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/auth-context";

const tabs = [
  { id: "account", label: "Account", icon: User },
  { id: "security", label: "Security", icon: Shield },
  { id: "email", label: "Email Preferences", icon: Mail },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "language", label: "Language", icon: Globe },
  { id: "privacy", label: "Privacy", icon: Lock },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function SettingsPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<TabId>("account");
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!user) return null;

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-navy">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Manage your account settings and preferences
        </p>
      </div>

      {saved && (
        <div className="rounded-md bg-green-50 border border-green-200 p-3 text-sm text-green-700">
          Settings saved successfully!
        </div>
      )}

      {/* Tab Navigation */}
      <div className="flex gap-1 overflow-x-auto border-b pb-px">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 shrink-0 border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? "border-teal text-teal"
                : "border-transparent text-muted-foreground hover:text-navy"
            }`}
          >
            <tab.icon className="h-4 w-4" />
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Account Settings */}
      {activeTab === "account" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Account Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">First Name</label>
                <Input defaultValue={user.firstName} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Last Name</label>
                <Input defaultValue={user.lastName} />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input type="email" defaultValue={user.email} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Phone</label>
              <Input type="tel" defaultValue={user.phone} />
            </div>
            <div className="flex justify-end">
              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="bg-teal text-white hover:bg-teal-dark"
              >
                {isSaving ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Save className="mr-2 h-4 w-4" />
                )}
                Save Changes
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Security */}
      {activeTab === "security" && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Change Password</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Current Password</label>
                <Input type="password" placeholder="••••••••" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">New Password</label>
                <Input type="password" placeholder="••••••••" />
                <div className="flex gap-1 mt-1">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-1 flex-1 rounded-full bg-gray-200" />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  Use 8+ characters with a mix of letters, numbers & symbols
                </p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Confirm New Password</label>
                <Input type="password" placeholder="••••••••" />
              </div>
              <div className="flex justify-end">
                <Button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="bg-teal text-white hover:bg-teal-dark"
                >
                  Update Password
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Login History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="divide-y text-sm">
                {[
                  { date: "28 Mar 2026, 10:15 AM", device: "Chrome · Windows", ip: "103.xx.xx.45", status: "Success" },
                  { date: "27 Mar 2026, 9:30 AM", device: "Chrome · Windows", ip: "103.xx.xx.45", status: "Success" },
                  { date: "25 Mar 2026, 2:05 PM", device: "Safari · iPhone", ip: "49.xx.xx.12", status: "Success" },
                  { date: "24 Mar 2026, 11:00 AM", device: "Chrome · Windows", ip: "103.xx.xx.45", status: "Success" },
                ].map((entry, i) => (
                  <div key={i} className="flex items-center justify-between py-2.5">
                    <div>
                      <p className="font-medium text-navy">{entry.date}</p>
                      <p className="text-xs text-muted-foreground">
                        {entry.device} · IP: {entry.ip}
                      </p>
                    </div>
                    <span className="text-xs text-green-600 font-medium">
                      {entry.status}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Email Preferences */}
      {activeTab === "email" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Email Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: "Newsletter", description: "Monthly BAF newsletter", default: true },
              { label: "Important Updates", description: "Critical announcements and alerts", default: true },
              { label: "Event Reminders", description: "Notifications about upcoming events", default: true },
              { label: "News Digest", description: "Weekly news summary", default: false },
              { label: "Training Announcements", description: "New training programs and courses", default: true },
              { label: "Cluster Meetings", description: "Cluster meeting notices", default: true },
              { label: "Promotional Emails", description: "Offers from BAF partners", default: false },
            ].map((pref) => (
              <div key={pref.label} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{pref.label}</p>
                  <p className="text-xs text-muted-foreground">{pref.description}</p>
                </div>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input
                    type="checkbox"
                    defaultChecked={pref.default}
                    className="peer sr-only"
                  />
                  <div className="peer h-6 w-11 rounded-full bg-gray-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-teal peer-checked:after:translate-x-full peer-checked:after:border-white" />
                </label>
              </div>
            ))}
            <div className="border-t pt-4 space-y-2">
              <label className="text-sm font-medium">Email Frequency</label>
              <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option>Instant notifications</option>
                <option>Daily digest</option>
                <option>Weekly digest</option>
                <option>Monthly summary</option>
              </select>
            </div>
            <div className="flex justify-end">
              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="bg-teal text-white hover:bg-teal-dark"
              >
                Save Preferences
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Notifications */}
      {activeTab === "notifications" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Push Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: "New News", default: true },
              { label: "Event Invitations", default: true },
              { label: "Membership Reminders", default: true },
              { label: "Training Updates", default: true },
              { label: "Support Responses", default: true },
              { label: "Important Announcements", default: true },
            ].map((pref) => (
              <div key={pref.label} className="flex items-center justify-between">
                <p className="text-sm font-medium">{pref.label}</p>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input
                    type="checkbox"
                    defaultChecked={pref.default}
                    className="peer sr-only"
                  />
                  <div className="peer h-6 w-11 rounded-full bg-gray-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-teal peer-checked:after:translate-x-full peer-checked:after:border-white" />
                </label>
              </div>
            ))}
            <div className="border-t pt-4">
              <p className="text-sm font-medium mb-3">Quiet Hours</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs text-muted-foreground">Start</label>
                  <Input type="time" defaultValue="22:00" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-muted-foreground">End</label>
                  <Input type="time" defaultValue="07:00" />
                </div>
              </div>
            </div>
            <div className="flex justify-end">
              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="bg-teal text-white hover:bg-teal-dark"
              >
                Save Preferences
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Language */}
      {activeTab === "language" && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Language Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Dashboard Language</label>
              <select
                defaultValue={user.preferredLanguage}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="en">English</option>
                <option value="kn">ಕನ್ನಡ (Kannada)</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Content Language Preference</label>
              <p className="text-xs text-muted-foreground mb-2">
                Choose your preferred language for news, documents, and other content
              </p>
              <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option value="en">English</option>
                <option value="kn">ಕನ್ನಡ (Kannada)</option>
                <option value="both">Bilingual (show both)</option>
              </select>
            </div>
            <div className="flex justify-end">
              <Button
                onClick={handleSave}
                disabled={isSaving}
                className="bg-teal text-white hover:bg-teal-dark"
              >
                Save Preferences
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Privacy */}
      {activeTab === "privacy" && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Data Sharing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: "Share cluster info with cluster leaders", default: true },
                { label: "Share non-personal stats", default: true },
                { label: "Allow research use of non-personal data", default: false },
              ].map((pref) => (
                <div key={pref.label} className="flex items-center justify-between">
                  <p className="text-sm">{pref.label}</p>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input
                      type="checkbox"
                      defaultChecked={pref.default}
                      className="peer sr-only"
                    />
                    <div className="peer h-6 w-11 rounded-full bg-gray-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-teal peer-checked:after:translate-x-full peer-checked:after:border-white" />
                  </label>
                </div>
              ))}
              <div className="space-y-2">
                <label className="text-sm font-medium">Profile Visibility</label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                  <option value="private">Private</option>
                  <option value="cluster">Visible to cluster members</option>
                  <option value="public">Public</option>
                </select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Data Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border p-4">
                <h3 className="text-sm font-medium">Download My Data</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Export all your data in PDF, CSV, or JSON format
                </p>
                <Button variant="outline" size="sm" className="mt-3 text-xs">
                  Request Data Export
                </Button>
              </div>
              <div className="rounded-lg border border-red-200 p-4">
                <h3 className="text-sm font-medium text-red-700">
                  Delete Account
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Permanently delete your account and all associated data. This
                  action has a 30-day grace period.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3 text-xs border-red-200 text-red-600 hover:bg-red-50"
                >
                  Delete Account
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
