import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import { Color } from "@tiptap/extension-color";
import { TextStyle } from "@tiptap/extension-text-style";
import Highlight from "@tiptap/extension-highlight";
import TextAlign from "@tiptap/extension-text-align";
import Link from "@tiptap/extension-link";
import styles from "../../pages/Write.module.css";

export default function TiptapEditor({ content, onChange }) {
  const editor = useEditor({
    extensions: [
      StarterKit,

      Underline,

      TextStyle,

      Color.configure({
        types: ["textStyle"],
      }),

      Highlight.configure({
        multicolor: true,
      }),

      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),

      Link.configure({
        openOnClick: false,
        autolink: true,
        defaultProtocol: "https",
      }),
    ],

    content: content || "",

    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  if (!editor) {
    return null;
  }

  return (
    <div className={styles.tiptapWrapper}>

      {/* TOOLBAR */}
      <div className={styles.tiptapToolbar}>

        {/* BOLD */}
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={editor.isActive("bold") ? styles.active : ""}
          title="Bold"
        >
          B
        </button>

        {/* ITALIC */}
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={editor.isActive("italic") ? styles.active : ""}
          title="Italic"
        >
          I
        </button>

        {/* UNDERLINE */}
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={editor.isActive("underline") ? styles.active : ""}
          title="Underline"
        >
          U
        </button>

        {/* STRIKE */}
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={editor.isActive("strike") ? styles.active : ""}
          title="Strikethrough"
        >
          S
        </button>

        <span className={styles.toolbarDivider} />

        {/* BULLET LIST */}
        <button
          type="button"
          onClick={() =>
            editor.chain().focus().toggleBulletList().run()
          }
          className={
            editor.isActive("bulletList") ? styles.active : ""
          }
          title="Bullet list"
        >
          •
        </button>

        {/* NUMBERED LIST */}
        <button
          type="button"
          onClick={() =>
            editor.chain().focus().toggleOrderedList().run()
          }
          className={
            editor.isActive("orderedList") ? styles.active : ""
          }
          title="Numbered list"
        >
          1.
        </button>

        <span className={styles.toolbarDivider} />

        {/* HEADING 1 */}
        <button
          type="button"
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleHeading({ level: 1 })
              .run()
          }
          className={
            editor.isActive("heading", { level: 1 })
              ? styles.active
              : ""
          }
          title="Heading 1"
        >
          H1
        </button>

        {/* HEADING 2 */}
        <button
          type="button"
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleHeading({ level: 2 })
              .run()
          }
          className={
            editor.isActive("heading", { level: 2 })
              ? styles.active
              : ""
          }
          title="Heading 2"
        >
          H2
        </button>

        <span className={styles.toolbarDivider} />

        {/* ALIGN LEFT */}
        <button
          type="button"
          onClick={() =>
            editor.chain().focus().setTextAlign("left").run()
          }
          className={
            editor.isActive({ textAlign: "left" })
              ? styles.active
              : ""
          }
          title="Align left"
        >
          L
        </button>

        {/* ALIGN CENTER */}
        <button
          type="button"
          onClick={() =>
            editor.chain().focus().setTextAlign("center").run()
          }
          className={
            editor.isActive({ textAlign: "center" })
              ? styles.active
              : ""
          }
          title="Align center"
        >
          C
        </button>

        {/* ALIGN RIGHT */}
        <button
          type="button"
          onClick={() =>
            editor.chain().focus().setTextAlign("right").run()
          }
          className={
            editor.isActive({ textAlign: "right" })
              ? styles.active
              : ""
          }
          title="Align right"
        >
          R
        </button>

        <span className={styles.toolbarDivider} />

        {/* TEXT COLOR */}
        <label
          className={styles.colorPicker}
          title="Text color"
        >
          A

          <input
            type="color"
            onChange={(event) => {
              editor
                .chain()
                .focus()
                .setColor(event.target.value)
                .run();
            }}
          />
        </label>

        {/* HIGHLIGHT */}
        <label
          className={styles.highlightPicker}
          title="Highlight"
        >
          ✦

          <input
            type="color"
            onChange={(event) => {
              editor
                .chain()
                .focus()
                .toggleHighlight({
                  color: event.target.value,
                })
                .run();
            }}
          />
        </label>

        <span className={styles.toolbarDivider} />

        {/* LINK */}
        <button
          type="button"
          onClick={() => {
            const previousUrl =
              editor.getAttributes("link").href;

            const url = window.prompt(
              "Enter URL",
              previousUrl || "https://"
            );

            if (url === null) return;

            if (url === "") {
              editor.chain().focus().unsetLink().run();
              return;
            }

            editor
              .chain()
              .focus()
              .setLink({ href: url })
              .run();
          }}
          className={
            editor.isActive("link") ? styles.active : ""
          }
          title="Add link"
        >
          ↗
        </button>

        {/* UNDO */}
        <button
          type="button"
          onClick={() =>
            editor.chain().focus().undo().run()
          }
          disabled={!editor.can().undo()}
          title="Undo"
        >
          ↶
        </button>

        {/* REDO */}
        <button
          type="button"
          onClick={() =>
            editor.chain().focus().redo().run()
          }
          disabled={!editor.can().redo()}
          title="Redo"
        >
          ↷
        </button>
      </div>

      {/* EDITOR */}
      <EditorContent editor={editor} />

    </div>
  );
}