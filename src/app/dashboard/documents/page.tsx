'use client';

import { useState } from 'react';
import { PageHeader } from "@/components/feature/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, FileText, FileUp, Trash2 } from "lucide-react";
import { format } from "date-fns";

type Document = {
  id: number;
  title: string;
  fileName: string;
  uploadDate: Date;
  fileType: 'PDF' | 'DOCX' | 'XLSX';
};

const initialDocuments: Document[] = [
  { id: 1, title: 'Newsletter - August 2025', fileName: 'newsletter_aug_2025.pdf', uploadDate: new Date('2025-08-01'), fileType: 'PDF' },
  { id: 2, title: 'MoU with TechCorp', fileName: 'mou_techcorp.docx', uploadDate: new Date('2025-07-20'), fileType: 'DOCX' },
  { id: 3, title: 'Academic Calendar 2025-26', fileName: 'academic_calendar.xlsx', uploadDate: new Date('2025-06-15'), fileType: 'XLSX' },
];

export default function DocumentsPage() {
  const [documents, setDocuments] = useState(initialDocuments);

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Newsletters & Documents"
        description="Upload and manage newsletters, MoUs, and other official documents."
      />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1 animate-slide-in-from-bottom" style={{animationDelay: '100ms'}}>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2"><FileUp className="h-5 w-5" /> Upload Documents</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="doc-title">Document Title</Label>
                <Input id="doc-title" placeholder="e.g., Newsletter - September 2025" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="doc-file">Files</Label>
                <Input id="doc-file" type="file" accept=".pdf,.docx,.xlsx" multiple />
              </div>
            </CardContent>
            <CardFooter>
              <Button>Upload Files</Button>
            </CardFooter>
          </Card>
        </div>
        <div className="lg:col-span-2 animate-slide-in-from-bottom" style={{animationDelay: '200ms'}}>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Uploaded Documents</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Date Uploaded</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {documents.map((doc) => (
                    <TableRow key={doc.id}>
                      <TableCell className="font-medium flex items-center gap-2">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        {doc.title}
                      </TableCell>
                      <TableCell>{doc.fileType}</TableCell>
                      <TableCell>{format(doc.uploadDate, 'dd MMM yyyy')}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
