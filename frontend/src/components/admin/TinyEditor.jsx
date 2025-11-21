import { Editor } from '@tinymce/tinymce-react';

export default function TinyEditor({ value, onChange }) {
  return (
    <Editor
      apiKey="h2p84rwfu4o034f58bupf47q37etp3quc6f4999itsonsgnf"
      value={value}
      init={{
        height: 300,
        menubar: 'file edit view insert format tools table help', // pastikan table ada di menubar
        plugins: [
          'table', // plugin table
        ],
        toolbar:
          'undo redo | formatselect | bold italic backcolor | ' +
          'alignleft aligncenter alignright alignjustify | ' +
          'bullist numlist outdent indent | table | removeformat | help',
        table_toolbar:
          'tableprops tabledelete | tableinsertrowbefore tableinsertrowafter tabledeleterow | tableinsertcolbefore tableinsertcolafter tabledeletecol',
      }}
      onEditorChange={onChange}
    />
  );
}
