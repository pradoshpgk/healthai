import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertTriangle, 
  Loader2,
  Brain,
  Clipboard
} from "lucide-react";
import prescriptionTechImage from "@assets/generated_images/Prescription_analysis_technology_7d348bbc.png";

interface AnalysisResult {
  simplified: string;
  warnings: string[];
  medications: Array<{
    name: string;
    dosage: string;
    frequency: string;
    purpose: string;
  }>;
  abnormalValues: Array<{
    test: string;
    value: string;
    normalRange: string;
    concern: string;
  }>;
}

export function PrescriptionAnalysis() {
  const [file, setFile] = useState<File | null>(null);
  const [prescriptionText, setPrescriptionText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  //todo: remove mock functionality - replace with real AI analysis
  const handleAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisProgress(0);

    // Simulate analysis progress
    const progressInterval = setInterval(() => {
      setAnalysisProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate AI analysis delay
    setTimeout(() => {
      const mockResult: AnalysisResult = {
        simplified: "Your prescription contains Metformin for diabetes management and Lisinopril for blood pressure control. Take Metformin twice daily with meals to help regulate blood sugar. Lisinopril should be taken once daily, preferably in the morning. Both medications are commonly prescribed and generally safe when taken as directed.",
        warnings: [
          "Monitor blood pressure regularly while taking Lisinopril",
          "Take Metformin with food to reduce stomach upset",
          "Report any unusual fatigue or muscle pain immediately"
        ],
        medications: [
          {
            name: "Metformin",
            dosage: "500mg",
            frequency: "Twice daily",
            purpose: "Blood sugar control"
          },
          {
            name: "Lisinopril",
            dosage: "10mg",
            frequency: "Once daily",
            purpose: "Blood pressure management"
          }
        ],
        abnormalValues: [
          {
            test: "HbA1c",
            value: "8.2%",
            normalRange: "4.0-5.6%",
            concern: "Elevated - indicates poor diabetes control"
          },
          {
            test: "Blood Pressure",
            value: "145/92 mmHg",
            normalRange: "<120/80 mmHg",
            concern: "High - requires monitoring and treatment"
          }
        ]
      };
      
      setAnalysisResult(mockResult);
      setIsAnalyzing(false);
      console.log("Analysis completed:", mockResult);
    }, 2000);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      console.log("File uploaded:", selectedFile.name);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">Prescription Analysis</h1>
        <p className="text-lg text-muted-foreground">
          Upload your prescription or medical report for AI-powered analysis and simplification
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upload Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Upload Prescription
            </CardTitle>
            <CardDescription>
              Upload an image or PDF of your prescription for analysis
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="file-upload">Choose File</Label>
              <Input
                id="file-upload"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileUpload}
                data-testid="input-file-upload"
              />
              {file && (
                <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <FileText className="h-4 w-4" />
                  {file.name}
                </div>
              )}
            </div>

            <div>
              <Label htmlFor="prescription-text">Or Enter Prescription Text</Label>
              <Textarea
                id="prescription-text"
                placeholder="Paste your prescription text here..."
                value={prescriptionText}
                onChange={(e) => setPrescriptionText(e.target.value)}
                rows={6}
                data-testid="textarea-prescription"
              />
            </div>

            <Button 
              onClick={handleAnalysis}
              disabled={!file && !prescriptionText.trim() || isAnalyzing}
              className="w-full"
              data-testid="button-analyze"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Brain className="w-4 h-4 mr-2" />
                  Analyze Prescription
                </>
              )}
            </Button>

            {isAnalyzing && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Analysis Progress</span>
                  <span>{analysisProgress}%</span>
                </div>
                <Progress value={analysisProgress} />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Information Section */}
        <Card>
          <CardHeader>
            <CardTitle>How It Works</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <img 
                src={prescriptionTechImage} 
                alt="Prescription analysis technology"
                className="w-full h-48 object-cover rounded-lg"
              />
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold">Upload or Input</h4>
                    <p className="text-sm text-muted-foreground">
                      Upload your prescription image or enter the text directly
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold">AI Analysis</h4>
                    <p className="text-sm text-muted-foreground">
                      Our AI processes and simplifies complex medical language
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold">Clear Results</h4>
                    <p className="text-sm text-muted-foreground">
                      Receive easy-to-understand explanations and warnings
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analysis Results */}
      {analysisResult && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Analysis Results</h2>
          
          {/* Simplified Explanation */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clipboard className="h-5 w-5" />
                Simplified Explanation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground leading-relaxed">
                {analysisResult.simplified}
              </p>
            </CardContent>
          </Card>

          {/* Medications */}
          <Card>
            <CardHeader>
              <CardTitle>Medications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {analysisResult.medications.map((medication, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-2">
                    <h4 className="font-semibold text-lg">{medication.name}</h4>
                    <div className="space-y-1 text-sm">
                      <div><span className="font-medium">Dosage:</span> {medication.dosage}</div>
                      <div><span className="font-medium">Frequency:</span> {medication.frequency}</div>
                      <div><span className="font-medium">Purpose:</span> {medication.purpose}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Warnings */}
          {analysisResult.warnings.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  Important Warnings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {analysisResult.warnings.map((warning, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{warning}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Abnormal Values */}
          {analysisResult.abnormalValues.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  Abnormal Values
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analysisResult.abnormalValues.map((value, index) => (
                    <div key={index} className="p-4 border border-destructive/20 bg-destructive/5 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold">{value.test}</h4>
                        <Badge variant="destructive">Abnormal</Badge>
                      </div>
                      <div className="space-y-1 text-sm">
                        <div><span className="font-medium">Your Value:</span> <span className="text-destructive font-semibold">{value.value}</span></div>
                        <div><span className="font-medium">Normal Range:</span> {value.normalRange}</div>
                        <div><span className="font-medium">Concern:</span> {value.concern}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}