// Client upload route from the Vercel Blob documentation.
const { handleUpload } = require('@vercel/blob/client');
module.exports = async (req, res) => {
  try {
    const json = await handleUpload({
      body: req.body,
      request: req,
      onBeforeGenerateToken: async (pathname) => ({
        allowedContentTypes: ['text/plain', 'application/pdf'],
        addRandomSuffix: true,
        tokenPayload: JSON.stringify({ userId: 'preview-user-1' }),
      }),
      onUploadCompleted: async ({ blob, tokenPayload }) => { console.log('upload completed', blob.pathname, tokenPayload); },
    });
    res.status(200).json(json);
  } catch (error) { console.log('upload error', String(error)); res.status(400).json({ error: String(error.message || error) }); }
};
