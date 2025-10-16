"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  createValidAccountNumberMod11,
  validateAccountNoMod11,
  formatAccountNumber
} from "@/lib/account-number";

export default function Home() {
  const [generatedNumber, setGeneratedNumber] = useState<string>("");
  const [validationInput, setValidationInput] = useState<string>("");
  const [validationResult, setValidationResult] = useState<boolean | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    const newNumber = createValidAccountNumberMod11();
    setGeneratedNumber(newNumber);
    setCopied(false);
  };

  const handleValidate = () => {
    const isValid = validateAccountNoMod11(validationInput);
    setValidationResult(isValid);
  };

  const handleCopy = async () => {
    if (generatedNumber) {
      await navigator.clipboard.writeText(generatedNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Norwegian Account Numbers
            </h1>
            <p className="text-lg text-muted-foreground">
              Generate and validate Norwegian bank account numbers using the MOD-11 algorithm
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Generator Card */}
            <Card>
              <CardHeader>
                <CardTitle>Generate Account Number</CardTitle>
                <CardDescription>
                  Create a valid random Norwegian account number
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  onClick={handleGenerate}
                  className="w-full"
                  size="lg"
                >
                  Generate New Number
                </Button>

                {generatedNumber && (
                  <div className="space-y-3">
                    <div className="p-4 bg-muted rounded-lg">
                      <p className="text-2xl font-mono font-semibold text-center tracking-wider">
                        {formatAccountNumber(generatedNumber)}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={handleCopy}
                        variant="outline"
                        className="flex-1"
                      >
                        {copied ? "Copied!" : "Copy"}
                      </Button>
                      <div className="flex-1 p-2 bg-muted rounded-md text-center">
                        <p className="text-xs text-muted-foreground">Unformatted</p>
                        <p className="font-mono text-sm">{generatedNumber}</p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Validator Card */}
            <Card>
              <CardHeader>
                <CardTitle>Validate Account Number</CardTitle>
                <CardDescription>
                  Check if an account number is valid
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="validation-input">Account Number</Label>
                  <Input
                    id="validation-input"
                    placeholder="12345678903 or 1234.56.78903"
                    value={validationInput}
                    onChange={(e) => {
                      setValidationInput(e.target.value);
                      setValidationResult(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleValidate();
                      }
                    }}
                  />
                </div>

                <Button
                  onClick={handleValidate}
                  className="w-full"
                  size="lg"
                >
                  Validate
                </Button>

                {validationResult !== null && (
                  <div
                    className={`p-4 rounded-lg text-center font-medium ${
                      validationResult
                        ? "bg-green-100 dark:bg-green-950 text-green-800 dark:text-green-100"
                        : "bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-100"
                    }`}
                  >
                    {validationResult ? "✓ Valid Account Number" : "✗ Invalid Account Number"}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Info Card */}
          <Card>
            <CardHeader>
              <CardTitle>About MOD-11 Algorithm</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>
                Norwegian bank account numbers consist of 11 digits where the last digit is a check digit
                calculated using the MOD-11 algorithm.
              </p>
              <div className="space-y-1">
                <p className="font-semibold text-foreground">How it works:</p>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  <li>The first 10 digits are multiplied by weights [5, 4, 3, 2, 7, 6, 5, 4, 3, 2]</li>
                  <li>The sum is divided by 11 to get the remainder</li>
                  <li>Check digit = 11 - remainder (or 0 if remainder is 0)</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <footer className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
        <p>Norwegian Bank Account Number Generator & Validator</p>
      </footer>
    </div>
  );
}
