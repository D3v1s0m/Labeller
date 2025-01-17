"use client";

import { useState, useEffect } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/use-toast";
import styles from '../page.module.scss'

type Email = {
  id: string;
  address: string;
  isDeleted: boolean;
};

export default function FilterSettingsPage() {
  const [emails, setEmails] = useState<Email[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    // Fetch emails from backend
    const fetchEmails = async () => {
      // Simulated API call
      const response = await new Promise<Email[]>((resolve) =>
        setTimeout(
          () =>
            resolve([
              { id: "1", address: "user1@example.com", isDeleted: false },
              { id: "2", address: "user2@example.com", isDeleted: false },
              { id: "3", address: "user3@example.com", isDeleted: false },
            ]),
          1000
        )
      );
      setEmails(response);
    };
    fetchEmails();
  }, []);

  const handleDelete = (id: string) => {
    setEmails(
      emails.map((email) =>
        email.id === id ? { ...email, isDeleted: !email.isDeleted } : email
      )
    );
    setHasChanges(true);
  };

  const handleSave = async () => {
    // Simulated API call to save changes
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setEmails(emails.filter((email) => !email.isDeleted));
    setHasChanges(false);
    toast({
      title: "Changes Saved",
      description: "Filter settings updated successfully.",
    });
  };

  const handleCancel = () => {
    setEmails(emails.map((email) => ({ ...email, isDeleted: false })));
    setHasChanges(false);
  };

  const filteredEmails = emails.filter((email) =>
    email.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={styles.dashboardPage}>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Filter Settings</h1>
        <Card>
          <CardHeader>
            <CardTitle>Email Filters</CardTitle>
            <CardDescription>
              Manage email filters for your account.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Input
                type="search"
                placeholder="Search emails..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="space-y-2">
                {filteredEmails.map((email) => (
                  <div
                    key={email.id}
                    className={`flex items-center justify-between p-2 rounded ${
                      email.isDeleted ? "bg-red-100 dark:bg-red-900" : "bg-card"
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        checked={email.isDeleted}
                        onCheckedChange={() => handleDelete(email.id)}
                      />
                      <span
                        className={
                          email.isDeleted ? "line-through opacity-50" : ""
                        }
                      >
                        {email.address}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(email.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button
              variant="outline"
              onClick={handleCancel}
              disabled={!hasChanges}
            >
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={!hasChanges}>
              Save Changes
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
