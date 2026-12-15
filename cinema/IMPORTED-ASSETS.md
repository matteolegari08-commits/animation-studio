# Imported assets — V20 staging
Use Blender to export self-contained GLB 2.0 with embedded textures. Prefer lightweight stylized assets, CC0 or CC BY 4.0. Verify the original license and redistribution rights independently; metadata alone does not establish permission.
Run from cinema:
python asset_manager.py inspect model.glb
python asset_manager.py register model.glb --id robot-v1 --label Robot --category Characters --source SOURCE_URL --author AUTHOR --license CC0-1.0
Commit the model, manifest and required attribution/license notices together only after review. Keep binary models out of AI prompts. Read metadata selectively.
Status: staging/metadata only. Character Studio already has an asynchronous GLTF importer. Cinema's synchronous factories and offline packer still require an awaited preload phase and a locally bundled compatible GLTFLoader before imported models can be used in rendered episodes. Do not register a model as a working cinema resource until browser preview, offline rendering and deterministic animation tests pass.
