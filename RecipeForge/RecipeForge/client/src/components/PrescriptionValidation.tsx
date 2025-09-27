import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Shield, 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  Loader2,
  FileCheck,
  Clock
} from "lucide-react";

interface ValidationResult {
  status: "safe" | "review" | "unsafe";
  confidence: number;
  issues: Array<{
    type: "warning" | "error" | "info";
    message: string;
    severity: "low" | "medium" | "high";
  }>;
  recommendations: string[];
  checkTime: string;
}

export function PrescriptionValidation() {
  const [prescriptionText, setPrescriptionText] = useState("");
  const [isValidating, setIsValidating] = useState(false);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);

  //todo: remove mock functionality - replace with real Google Cloud Healthcare API
  const handleValidation = async () => {
    setIsValidating(true);
    
    // Simulate validation delay
    setTimeout(() => {
      const mockResult: ValidationResult = {
        status: prescriptionText.toLowerCase().includes("unsafe") ? "unsafe" : 
                prescriptionText.toLowerCase().includes("review") ? "review" : "safe",
        confidence: 92,
        issues: [
          {
            type: "warning",
            message: "Drug interaction potential between Metformin and Warfarin",
            severity: "medium"
          },
          {
            type: "info",
            message: "Dosage is within recommended guidelines",
            severity: "low"
          },
          {
            type: "warning",
            message: "Monitor kidney function with Metformin use",
            severity: "medium"
          }
        ],
        recommendations: [
          "Consider monitoring blood glucose levels more frequently",
          "Schedule kidney function tests every 6 months",
          "Inform all healthcare providers about current medications",
          "Take Metformin with meals to reduce GI side effects"
        ],
        checkTime: new Date().toLocaleString()
      };
      
      setValidationResult(mockResult);
      setIsValidating(false);
      console.log("Validation completed:", mockResult);
    }, 2000);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "safe":
        return <CheckCircle className="h-6 w-6 text-green-500" />;
      case "review":
        return <AlertTriangle className="h-6 w-6 text-amber-500" />;
      case "unsafe":
        return <XCircle className="h-6 w-6 text-red-500" />;
      default:
        return <Shield className="h-6 w-6" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "safe":
        return "bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800";
      case "review":
        return "bg-amber-50 border-amber-200 dark:bg-amber-950 dark:border-amber-800";
      case "unsafe":
        return "bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800";
      default:
        return "";
    }
  };

  const getIssueIcon = (type: string) => {
    switch (type) {
      case "error":
        return <XCircle className="h-4 w-4 text-red-500" />;
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-amber-500" />;
      case "info":
        return <CheckCircle className="h-4 w-4 text-blue-500" />;
      default:
        return <Shield className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">Prescription Validation</h1>
        <p className="text-lg text-muted-foreground">
          Validate your prescription for safety and correctness using advanced AI analysis
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileCheck className="h-5 w-5" />
              Enter Prescription
            </CardTitle>
            <CardDescription>
              Paste your prescription text for comprehensive safety validation
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Enter your prescription details here...

Example:
Metformin 500mg twice daily with meals
Lisinopril 10mg once daily in morning
Blood pressure monitoring required"
              value={prescriptionText}
              onChange={(e) => setPrescriptionText(e.target.value)}
              rows={8}
              data-testid="textarea-prescription-validation"
            />

            <Button 
              onClick={handleValidation}
              disabled={!prescriptionText.trim() || isValidating}
              className="w-full"
              data-testid="button-validate"
            >
              {isValidating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Validating...
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4 mr-2" />
                  Validate Prescription
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Information Section */}
        <Card>
          <CardHeader>
            <CardTitle>Validation Process</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Alert>
                <Shield className="h-4 w-4" />
                <AlertDescription>
                  Our validation system checks for drug interactions, dosage accuracy, 
                  contraindications, and safety warnings using the latest medical databases.
                </AlertDescription>
              </Alert>
              
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold">Drug Interaction Check</h4>
                    <p className="text-sm text-muted-foreground">
                      Analyzes potential interactions between medications
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold">Dosage Verification</h4>
                    <p className="text-sm text-muted-foreground">
                      Ensures dosages are within safe therapeutic ranges
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold">Safety Assessment</h4>
                    <p className="text-sm text-muted-foreground">
                      Reviews contraindications and special warnings
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Validation Results */}
      {validationResult && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Validation Results</h2>
          
          {/* Status Card */}
          <Card className={getStatusColor(validationResult.status)}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {getStatusIcon(validationResult.status)}
                  <div>
                    <h3 className="text-xl font-bold capitalize">
                      {validationResult.status === "safe" ? "Safe to Use" :
                       validationResult.status === "review" ? "Needs Review" : "Safety Concerns"}
                    </h3>
                    <p className="text-sm opacity-80">
                      Confidence: {validationResult.confidence}%
                    </p>
                  </div>
                </div>
                <Badge variant={validationResult.status === "safe" ? "secondary" : "destructive"}>
                  {validationResult.status.toUpperCase()}
                </Badge>
              </CardTitle>
              <div className="flex items-center gap-2 text-sm opacity-70">
                <Clock className="h-4 w-4" />
                Checked: {validationResult.checkTime}
              </div>
            </CardHeader>
          </Card>

          {/* Issues */}
          {validationResult.issues.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Identified Issues</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {validationResult.issues.map((issue, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                      {getIssueIcon(issue.type)}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium capitalize">{issue.type}</span>
                          <Badge 
                            variant={issue.severity === "high" ? "destructive" : 
                                   issue.severity === "medium" ? "default" : "secondary"}
                          >
                            {issue.severity}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{issue.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Recommendations */}
          {validationResult.recommendations.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {validationResult.recommendations.map((recommendation, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm">{recommendation}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Next Steps */}
          <Card>
            <CardHeader>
              <CardTitle>Next Steps</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {validationResult.status === "unsafe" && (
                  <Alert variant="destructive">
                    <XCircle className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Do not take this medication combination.</strong> Contact your healthcare provider immediately to discuss alternative options.
                    </AlertDescription>
                  </Alert>
                )}
                
                {validationResult.status === "review" && (
                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Consult your healthcare provider</strong> before taking these medications to address the identified concerns.
                    </AlertDescription>
                  </Alert>
                )}
                
                {validationResult.status === "safe" && (
                  <Alert>
                    <CheckCircle className="h-4 w-4" />
                    <AlertDescription>
                      Your prescription appears safe. Follow the dosage instructions and monitor for any unusual symptoms.
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}