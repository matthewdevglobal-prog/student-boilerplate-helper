import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    // Register the command 'student-helper.insertBoilerplate'
    let disposable = vscode.commands.registerCommand('student-helper.insertBoilerplate', () => {
        const editor = vscode.window.activeTextEditor;
        
        // Check if a file is open
        if (!editor) {
            vscode.window.showInformationMessage('No active editor found! Open a file first.');
            return;
        }

        // The valuable code snippet
        const boilerplate = `
// Premium React Component Structure
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';

const Container = styled.div\` padding: 20px; \`;

export const PremiumComponent = () => {
    const [data, setData] = useState(null);
    
    // Auto-included best practices
    useEffect(() => {
        // Fetch logic here
    }, []);

    return <Container>Hello Student! 🚀</Container>;
};
        `;

        // Insert the code at the cursor position
        editor.edit(editBuilder => {
            editBuilder.insert(editor.selection.active, boilerplate);
        });
        
        // 1. Show Success Message
        vscode.window.showInformationMessage('Premium boilerplate inserted! You are a coding genius! 🚀');

        // 2. Show Donation Popup after 1.5 seconds
        setTimeout(() => {
            vscode.window.showInformationMessage(
                '☕ Love this extension? Support my studies!', 
                'Donate', 
                'Later'
            ).then(selection => {
                if (selection === 'Donate') {
                    // REPLACE THIS LINK with your GitHub Sponsors or Payoneer link
                    vscode.env.openExternal(vscode.Uri.parse('https://github.com/sponsors/https://matthewdevglobal-prog'));
                }
            });
        }, 1500);
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}   