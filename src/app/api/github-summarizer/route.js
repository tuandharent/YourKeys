import { NextResponse } from 'next/server';
import { supabase } from '../../../lib/supabase';

export async function POST(request) {
  try {
    const body = await request.json();
    const { key, githubRepoUrl } = body;
    
    // Check API key
    if (!key) {
      return NextResponse.json(
        { message: 'API key is required' },
        { status: 400 }
      );
    }

    // Check githubRepoUrl
    if (!githubRepoUrl) {
      return NextResponse.json(
        { message: 'GitHub repository URL is required' },
        { status: 400 }
      );
    }
    
    // Validate API key from Supabase
    const { data, error } = await supabase
      .from('api_keys')
      .select('*')
      .eq('key', key)
      .single();
    
    if (error && error.code !== 'PGRST116') {
      console.error('Supabase error:', error);
      return NextResponse.json(
        { message: 'Server error during API key validation' },
        { status: 500 }
      );
    }
    
    // If key not found
    if (!data) {
      return NextResponse.json(
        { message: 'Invalid API key' },
        { status: 401 }
      );
    }
    
    // Update usage count and last used time
    const { error: updateError } = await supabase
      .from('api_keys')
      .update({
        usage: (data.usage || 0) + 1,
        last_used_at: new Date().toISOString()
      })
      .eq('id', data.id);
    
    if (updateError) {
      console.warn('Unable to update API key usage information:', updateError);
    }
    
    // Fetch repo info first
    const repoInfo = await getRepoInfo(githubRepoUrl);

    // Then run summarization in parallel with other tasks
    const [summary] = await Promise.all([
      summarizeReadme(repoInfo.readmeContent),
      // Add any other parallel tasks here if needed
    ]);

    // Combine results for final response
    const summaryResult = {
      repositoryUrl: githubRepoUrl,
      repoInfo: {
        name: repoInfo.name,
        description: repoInfo.description,
        stars: repoInfo.stars,
        forks: repoInfo.forks,
        lastCommit: repoInfo.lastCommit,
        languages: repoInfo.languages,
        primaryLanguage: repoInfo.primaryLanguage,
      },
      summary: summary,
      timestamp: new Date().toISOString()
    };
    
    return NextResponse.json({
      message: 'Success',
      data: summaryResult
    });
  } catch (error) {
    console.error('Error processing request:', error);
    return NextResponse.json(
      { message: 'Server error', error: error.message },
      { status: 500 }
    );
  }
} 

async function getRepoInfo(githubRepoUrl) {
  try {
    // Convert URL to API format
    const [owner, repo] = githubRepoUrl
      .replace('https://github.com/', '')
      .replace('.git', '')
      .split('/');

    // Call GitHub API to get repo information
    const repoResponse = await fetch(
      `https://api.github.com/repos/${owner}/${repo}`,
      {
        headers: {
          'Accept': 'application/vnd.github.v3+json',
          'User-Agent': 'Node.js'
        }
      }
    );

    if (!repoResponse.ok) {
      throw new Error('Unable to fetch repository information');
    }

    const repoData = await repoResponse.json();

    // Get language information
    const languagesResponse = await fetch(
      `https://api.github.com/repos/${owner}/${repo}/languages`,
      {
        headers: {
          'Accept': 'application/vnd.github.v3+json',
          'User-Agent': 'Node.js'
        }
      }
    );

    const languagesData = await languagesResponse.json();
    const languages = Object.keys(languagesData);
    
    // Get README content
    const readmeContent = await getReadmeContent(githubRepoUrl);

    return {
      name: repoData.name,
      description: repoData.description || 'No description available',
      stars: repoData.stargazers_count,
      forks: repoData.forks_count,
      lastCommit: repoData.updated_at,
      languages: languages,
      primaryLanguage: languages.length > 0 ? languages[0] : 'Unknown',
      readmeContent: readmeContent
    };
  } catch (error) {
    console.error('Error getting repository information:', error);
    // Return default data if unable to fetch
    return {
      name: 'Unknown',
      description: 'Unable to fetch repository information',
      stars: 0,
      forks: 0,
      lastCommit: new Date().toISOString(),
      languages: ['Unknown'],
      primaryLanguage: 'Unknown',
      readmeContent: 'No README content available'
    };
  }
}

async function getReadmeContent(githubRepoUrl) {
  try {
    // Convert URL to API format
    const [owner, repo] = githubRepoUrl
      .replace('https://github.com/', '')
      .replace('.git', '')
      .split('/');

    // Call GitHub API to get README content
    const response = await fetch(
      `https://api.github.com/repos/${owner}/${repo}/readme`,
      {
        headers: {
          'Accept': 'application/vnd.github.v3.raw',
          'User-Agent': 'Node.js'
        }
      }
    );

    if (!response.ok) {
      throw new Error('Unable to fetch README content');
    }

    const readmeContent = await response.text();
    return readmeContent;

  } catch (error) {
    console.error('Error getting README from GitHub:', error);
    return 'Unable to fetch README content';
  }
}

async function summarizeReadme(readmeContent) {
  try {
    // This is a simple version to create summary
    // In practice, AI can be used to create higher quality summaries
    
    // Simple processing: get first 3 non-empty lines
    const lines = readmeContent.split('\n').filter(line => line.trim() !== '');
    const firstThreeLines = lines.slice(0, 3).join(' ');
    
    // Process markdown headings
    const cleanSummary = firstThreeLines
      .replace(/#/g, '')
      .replace(/\*\*/g, '')
      .trim();
    
    return cleanSummary || 'Unable to create summary from README content';
  } catch (error) {
    console.error('Error summarizing README content:', error);
    return 'Unable to create summary';
  }
}


