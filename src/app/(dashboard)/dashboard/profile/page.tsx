"use client";

import { useState } from "react";
import { Save, Loader2, Camera, User } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth-context";

export default function ProfilePage() {
  const { user } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!user) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-navy">
          My Profile
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your personal information and preferences
        </p>
      </div>

      {saved && (
        <div className="rounded-md bg-green-50 border border-green-200 p-3 text-sm text-green-700">
          Profile updated successfully!
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Avatar & Basic Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Avatar */}
            <div className="flex items-center gap-4">
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-teal text-2xl font-bold text-white">
                {user.firstName[0]}
                {user.lastName[0]}
                <button
                  type="button"
                  className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-white border shadow-sm hover:bg-gray-50"
                  aria-label="Change profile photo"
                >
                  <Camera className="h-3.5 w-3.5 text-gray-600" />
                </button>
              </div>
              <div>
                <p className="font-heading text-lg font-semibold text-navy">
                  {user.firstName} {user.lastName}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className="text-xs">
                    {user.membershipNumber}
                  </Badge>
                  <Badge className="bg-teal/10 text-teal text-xs">
                    {user.role === "mc_member"
                      ? "MC Member"
                      : user.role === "admin"
                        ? "Admin"
                        : user.role === "cluster_president"
                          ? "Cluster President"
                          : "Member"}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="firstName" className="text-sm font-medium">
                  First Name
                </label>
                <Input id="firstName" defaultValue={user.firstName} />
              </div>
              <div className="space-y-2">
                <label htmlFor="lastName" className="text-sm font-medium">
                  Last Name
                </label>
                <Input id="lastName" defaultValue={user.lastName} />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email Address
              </label>
              <Input id="email" type="email" defaultValue={user.email} />
            </div>

            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-medium">
                Phone Number
              </label>
              <Input id="phone" type="tel" defaultValue={user.phone} />
            </div>

            <div className="space-y-2">
              <label htmlFor="bio" className="text-sm font-medium">
                Bio / Description
              </label>
              <textarea
                id="bio"
                rows={3}
                defaultValue={user.bio}
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="language" className="text-sm font-medium">
                Preferred Language
              </label>
              <select
                id="language"
                defaultValue={user.preferredLanguage}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="en">English</option>
                <option value="kn">ಕನ್ನಡ (Kannada)</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Association Information (read-only for regular members) */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between text-base">
              Association Information
              <Badge variant="outline" className="text-xs font-normal">
                Contact admin to edit
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Apartment Name</p>
                <p className="text-sm font-medium">{user.apartmentName}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Registration No.</p>
                <p className="text-sm font-medium">{user.apartmentRegistration}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Units</p>
                <p className="text-sm font-medium">{user.units}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">BBMP Ward</p>
                <p className="text-sm font-medium">{user.wardName}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Cluster</p>
                <p className="text-sm font-medium">{user.cluster}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Zone</p>
                <p className="text-sm font-medium">{user.clusterZone}</p>
              </div>
              <div className="space-y-1 sm:col-span-2">
                <p className="text-xs text-muted-foreground">Address</p>
                <p className="text-sm font-medium">{user.address}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={isSaving}
            className="bg-teal text-white hover:bg-teal-dark"
          >
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
