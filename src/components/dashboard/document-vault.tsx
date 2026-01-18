'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DocumentParser } from '@/lib/compliance/document-parser';
import { Upload, FileText, Folder } from 'lucide-react';

interface UploadedFile {
  name: string;
  category: string;
  size: string;
}

export function DocumentVault() {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  // Mock upload handler
  const handleFileUpload = (fileList: FileList | null) => {
    if (!fileList) return;

    const newFiles: UploadedFile[] = [];
    Array.from(fileList).forEach((file) => {
      // Jules Logic: Parse name and categorize
      const category = DocumentParser.categorizeDocument(file.name);
      newFiles.push({
        name: file.name,
        category: category,
        size: `${(file.size / 1024).toFixed(1)} KB`
      });
    });

    setFiles((prev) => [...prev, ...newFiles]);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileUpload(e.dataTransfer.files);
  };

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur">
      <CardHeader>
        <CardTitle>Automated Document Vault</CardTitle>
        <CardDescription>Drag & Drop your legal documents. Jules will organize them automatically.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Upload Area */}
          <div
            className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center text-center transition-colors
              ${isDragging ? 'border-primary bg-primary/5' : 'border-muted-foreground/25 hover:border-primary/50'}`}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
          >
            <div className="bg-background/50 p-4 rounded-full mb-4">
               <Upload className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium">Drop files here</h3>
            <p className="text-sm text-muted-foreground mt-2 mb-6">Support for PDF, PNG, JPG</p>
            <label htmlFor="file-upload">
              <div className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 cursor-pointer">
                <span>Select Files</span>
              </div>
              <input
                id="file-upload"
                type="file"
                className="hidden"
                multiple
                onChange={(e) => handleFileUpload(e.target.files)}
              />
            </label>
          </div>

          {/* Organized View */}
          <div className="space-y-4">
             <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Recent Activity</h4>

             {files.length === 0 ? (
               <div className="flex flex-col items-center justify-center h-full text-muted-foreground pb-10">
                 <Folder className="h-10 w-10 mb-2 opacity-20" />
                 <p>Vault is empty</p>
               </div>
             ) : (
               <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
                 {files.map((file, idx) => (
                   <div key={idx} className="flex items-center p-3 rounded-lg border border-border bg-card/40 animate-in fade-in slide-in-from-bottom-2">
                      <div className="p-2 bg-secondary rounded mr-3">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{file.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                           <Badge variant="secondary" className="text-[10px] h-5">{file.category}</Badge>
                           <span className="text-[10px] text-muted-foreground">{file.size}</span>
                        </div>
                      </div>
                   </div>
                 ))}
               </div>
             )}
          </div>

        </div>
      </CardContent>
    </Card>
  );
}
