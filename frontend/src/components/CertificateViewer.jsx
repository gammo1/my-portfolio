
function CertificateViewer({ image, onClose }) {
  if (!image) {
    return null
  }

  return (
    <div
      className="certificate-viewer active"
      onClick={onClose}
    >
      <button
        className="certificate-close"
        onClick={onClose}
        type="button"
        aria-label="Close certificate"
      >
        &times;
      </button>

      <div
        className="certificate-pdf"
        onClick={(event) => event.stopPropagation()}
      >
        <iframe
          src={image}
          title="Certificate PDF"
          width="100%"
          height="100%"
        />
      </div>
    </div>
  )
}

export default CertificateViewer
