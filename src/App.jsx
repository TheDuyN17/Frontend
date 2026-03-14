import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import NotFound from "./pages/NotFound";
import Forbidden from "./pages/Forbidden";
import EFormTemplate from "./pages/EFormTemplate";
import EFlowWorkflow from "./pages/EFlowWorkflow";
import WorkflowEditor from "./pages/WorkflowEditor";
import ERequest from "./pages/ERequest";
import TransactionDetail from "./pages/TransactionDetail";
import WorkflowDesigner from "./pages/WorkflowDesigner";
import FormBuilder from "./pages/FormBuilder";
import Login from "./pages/Login";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/erequest" replace />} />
        <Route path="/eform" element={<EFormTemplate />} />
        <Route path="/eform/form-builder/:id" element={<FormBuilder />} />
        <Route path="/eflow" element={<EFlowWorkflow />} />
        <Route path="/erequest" element={<ERequest />} />
        <Route path="/erequest/transaction/:id" element={<TransactionDetail />} />
        <Route path="/eflow/edit/:id" element={<WorkflowEditor />} />
        <Route path="/eflow/designer/:id" element={<WorkflowDesigner />} />
        <Route path="/403" element={<Forbidden />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
