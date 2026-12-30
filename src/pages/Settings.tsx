import { useEffect, useRef, useState } from 'react';
import { Download, Eye, EyeOff, Save, Upload } from 'lucide-react';
import { db, getSetting, setSetting } from '../db';
import { Button, Field, Select, toast } from '../components/ui';
import { IMAGE_MODELS, VIDEO_MODELS } from '../lib/gemini';
import { saveBlob } from '../lib/platform';

export default function Settings() {
  const [key, setKey] = useState('');
  const [show, setShow] = useState(false);
  const [imageModel, setImageModel] = useState(IMAGE_MODELS[0].v);
  const [videoModel, setVideoModel] = useState(VIDEO_MODELS[0].v);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    (async () => {
      setKey(await getSetting('geminiKey', ''));
      setImageModel(await getSetting('imageModel', IMAGE_MODELS[0].v));
      setVideoModel(await getSetting('videoModel', VIDEO_MODELS[0].v));
    })();
  }, []);

  const save = async () => {
    await setSetting('geminiKey', key.trim());
    await setSetting('imageModel', imageModel);
    await setSetting('videoModel', videoModel);
    toast('Configurações salvas');
  };

  const exportBackup = async () => {
    const data = {
      app: 'avatar-studio', version: 1, exportedAt: new Date().toISOString(),
      avatars: await db.avatars.toArray(),
      prompts: await db.prompts.toArray(),
    };
    await saveBlob(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }), `avatar-studio-${new Date().toISOString().slice(0, 10)}.json`);
  };

  const importBackup = async (f?: File) => {
    if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      if (data.app !== 'avatar-studio') throw new Error('Arquivo não é um backup do Avatar Studio');
      await db.transaction('rw', db.avatars, db.prompts, async () => {
        await db.avatars.bulkPut(data.avatars ?? []);
        await db.prompts.bulkPut(data.prompts ?? []);
      });
      toast(`Importado: ${data.avatars?.length ?? 0} avatares, ${data.prompts?.length ?? 0} prompts`);
    } catch (e: any) {
      toast(e.message, 'err');
    }
  };

  return (
    <div className="page" style={{ maxWidth: 820 }}>
      <div className="page-head">
        <div>
          <h1>Configurações</h1>
          <p>API, modelos e backup.</p>
        </div>
      </div>
      <div className="stack">
        <div className="panel stack">
          <div className="panel-title">API Gemini (Nano Banana + VEO)</div>
          <Field label="Chave da API" hint="Crie em aistudio.google.com/apikey. Fica salva só neste computador. VEO exige projeto com faturamento ativo.">
            <div className="row" style={{ flexWrap: 'nowrap' }}>
              <input className="input mono" type={show ? 'text' : 'password'} value={key} onChange={(e) => setKey(e.target.value)} placeholder="AIza…" />
              <button className="icon-btn" onClick={() => setShow(!show)}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </div>
          </Field>
          <div className="grid-2">
            <Field label="Modelo de imagem"><Select value={imageModel} onChange={setImageModel} options={IMAGE_MODELS} /></Field>
            <Field label="Modelo de vídeo"><Select value={videoModel} onChange={setVideoModel} options={VIDEO_MODELS} /></Field>
          </div>
          <div><Button variant="primary" onClick={save}><Save size={15} /> Salvar</Button></div>
        </div>

        <div className="panel stack">
          <div className="panel-title">Backup</div>
          <p className="muted small">Exporta avatares (inclui imagem de referência) e prompts. Mídias geradas ficam fora do backup — baixe-as pela galeria.</p>
          <div className="row">
            <Button onClick={exportBackup}><Download size={15} /> Exportar backup</Button>
            <Button onClick={() => fileRef.current?.click()}><Upload size={15} /> Importar backup</Button>
            <input ref={fileRef} type="file" accept="application/json" hidden onChange={(e) => importBackup(e.target.files?.[0])} />
          </div>
        </div>

        <div className="panel stack">
          <div className="panel-title">Boas práticas</div>
          <ul className="muted small" style={{ margin: 0, paddingLeft: 18, lineHeight: 1.8 }}>
            <li>Gere primeiro o <b>Rosto frontal (master)</b> e defina como referência — todo o resto herda o rosto.</li>
            <li>Prompts em inglês dão mais precisão; as falas do VEO usam o idioma e sotaque do avatar.</li>
            <li>TikTok, Instagram e YouTube exigem o rótulo de <b>conteúdo gerado por IA</b> em pessoas realistas.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
