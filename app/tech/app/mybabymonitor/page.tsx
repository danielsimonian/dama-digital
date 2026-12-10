import { MBM_HTML } from './conteudo';

// Marcação estática e nossa (sem dado de usuário): a LP original é HTML puro, mantida igual.
export default function MyBabyMonitorPage() {
  return <div dangerouslySetInnerHTML={{ __html: MBM_HTML }} />;
}
